// RAINLINE V1 deterministic dossier bundler (18 scenes, 162 hotspots, 60 puzzles, 10 villagers).
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyDirectorySorted(srcDir: string, dstDir: string): void {
  mkdirSync(dstDir, { recursive: true });
  const entries = readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  for (const entry of entries) {
    const srcPath = join(srcDir, entry.name);
    const dstPath = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectorySorted(srcPath, dstPath);
    } else if (entry.isFile()) {
      cpSync(srcPath, dstPath);
    }
  }
}

function main(): void {
  const rootDir = fileURLToPath(new URL('.', import.meta.url));
  const outArg = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || join(rootDir, 'out');
  const outDir = resolve(outArg);

  const srcGame = join(rootDir, 'game');
  const srcShots = join(rootDir, 'screenshots');
  const outGame = join(outDir, 'game');
  const outShots = join(outDir, 'screenshots');

  mkdirSync(outDir, { recursive: true });
  rmSync(outGame, { recursive: true, force: true });
  rmSync(outShots, { recursive: true, force: true });

  copyDirectorySorted(srcGame, outGame);
  if (existsSync(srcShots)) {
    copyDirectorySorted(srcShots, outShots);
  } else {
    mkdirSync(outShots, { recursive: true });
  }

  const dossierBytes = buildDossier(outDir, DOSSIER_CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossierBytes);
}

main();
