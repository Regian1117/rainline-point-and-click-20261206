export function paintMountainMistBackdrop(ctx, palette = {}, seed = 1, t = 0) {
  const skyStops = palette.skyStops || DEFAULT_SKY_STOPS;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 356 }, skyStops, seed);

  const ridgeSpecs = [
    { baseY: 238, amp: 58, color: palette.farRidge || '#5c7c8c', ink: '#3b5362', step: 112 },
    { baseY: 274, amp: 46, color: palette.midRidge || '#486b73', ink: '#2c464f', step: 86 },
    { baseY: 306, amp: 34, color: palette.nearRidge || '#375953', ink: '#223b37', step: 74 },
  ];

  for (let r = 0; r < ridgeSpecs.length; r += 1) {
    const spec = ridgeSpecs[r];
    const pts = buildRidgeContour(spec.baseY, spec.amp, spec.step, seed + r * 17);
    const ridgeWash = ctx.createLinearGradient(0, spec.baseY - spec.amp, 68, spec.baseY + 65);
    ridgeWash.addColorStop(0, spec.color);
    ridgeWash.addColorStop(0.34, spec.color);
    ridgeWash.addColorStop(0.72, skyStops[skyStops.length - 1] || DEFAULT_SKY_STOPS[2]);
    ridgeWash.addColorStop(1, spec.color);
    ctx.save();
    ctx.fillStyle = ridgeWash;
    ctx.beginPath();
    ctx.moveTo(0, 388);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.lineTo(1024, 388);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha *= 0.44 + r * 0.15;
    strokeInkContourPath(ctx, pts, spec.ink, 1.2, false);
    paintPineCrestAccents(ctx, pts, spec, seed + r * 29, r);
    ctx.restore();
  }

  paintTerracedTeaHills(ctx, palette.teaRow || '#457860', seed + 41);
  paintDriftingMistRibbons(ctx, palette.mistTint || 'rgba(232, 245, 246, 0.34)', seed + 7, t);
  paintPaperGrainOverlay(ctx, { x: 0, y: 32, w: 1024, h: 356 }, seed + 19, 0.045);
}

export function paintTerracedTeaHills(ctx, shrubColor = '#457860', seed = 41) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let band = 0; band < 3; band += 1) {
    const y = 278 + band * 26;
    const xStart = 396 + band * 34;
    const teaWash = ctx.createLinearGradient(0, y, 0, y + 54);
    teaWash.addColorStop(0, band === 0 ? '#729175' : shrubColor);
    teaWash.addColorStop(0.55, shrubColor);
    teaWash.addColorStop(1, '#274842');
    ctx.fillStyle = teaWash;
    ctx.beginPath();
    ctx.moveTo(xStart, y + 30);
    ctx.quadraticCurveTo(xStart + 220, y - 16, 1024, y + 18);
    ctx.lineTo(1024, y + 52);
    ctx.lineTo(xStart, y + 52);
    ctx.closePath();
    ctx.fill();

    for (let k = 0; k < 9; k += 1) {
      const u = (k + 0.53) / 9;
      const cx = xStart + 440 * u * (1 - u) + (1024 - xStart) * u ** 2;
      const cy = y + 30 * (1 - u) ** 2 - 32 * u * (1 - u) + 18 * u ** 2;
      const spread = 15 + pullDeterministicFloat(rng) * 13;
      paintGouacheDabCluster(ctx, cx, cy + 7, spread, 8, '#5a9473', 6, seed + k + band * 9);
      paintGouacheDabCluster(ctx, cx - 2, cy + 2, spread * 0.72, 3.5, band === 0 ? '#bac88c' : '#8ca87a', 4, seed + k * 3 + band);
    }
  }
  ctx.restore();
}

export function paintDriftingMistRibbons(ctx, mistTint = 'rgba(232, 245, 246, 0.34)', seed = 7, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let i = 0; i < 6; i += 1) {
    const drift = Math.sin(t * 0.4 + i * 1.1) * 35;
    const x = 270 + pullDeterministicFloat(rng) * 480 + drift;
    const y = 206 + i * 25 + pullDeterministicFloat(rng) * 9;
    const w = 220 + pullDeterministicFloat(rng) * 160;
    const swell = Math.sin(t * 0.5 + i) * 0.13;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w, 15 + i);
    const mist = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    mist.addColorStop(0, mistTint);
    mist.addColorStop(0.48, mistTint);
    mist.addColorStop(0.8, '#f0f8ef16');
    mist.addColorStop(1, '#f0f8ef00');
    ctx.fillStyle = mist;
    ctx.beginPath();
    ctx.moveTo(-1, 0.27);
    ctx.quadraticCurveTo(-0.65, -0.53, -0.4, -0.28 + swell);
    ctx.quadraticCurveTo(-0.08, -0.25, 0.05, -0.68 - swell);
    ctx.quadraticCurveTo(0.48, -0.88 + swell, 1, -0.18);
    ctx.quadraticCurveTo(0.58, 0.43, 0.23, 0.28 - swell);
    ctx.quadraticCurveTo(-0.38, 0.86 + swell, -1, 0.27);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function paintPineCrestAccents(ctx, pts, spec, seed, depth) {
  const rng = createDeterministicRng(seed);
  for (let i = 1; i < pts.length; i += 1) {
    const left = pts[i - 1];
    const right = pts[i];
    const count = Math.floor((right.x - left.x) / (depth === 0 ? 11 : 9));
    const center = 0.25 + pullDeterministicFloat(rng) * 0.5;
    for (let tree = 0; tree < count; tree += 1) {
      const u = center + (tree / count - 0.5) * 0.53;
      const x = left.x + (right.x - left.x) * u;
      const y = left.y + (right.y - left.y) * u + 2;
      const height = (0.45 + pullDeterministicFloat(rng) * 0.55) * (15 + depth * 7);
      const spread = height * 0.31;
      ctx.fillStyle = tree % 3 === 0 ? spec.color : spec.ink;
      ctx.beginPath();
      ctx.moveTo(x, y - height);
      for (const side of [1, -1]) {
        for (const tier of (side === 1 ? [0.3, 0.49, 0.69, 0.89] : [0.9, 0.69, 0.49, 0.29])) {
          const branchY = y - height * (1 - tier);
          const tip = x + side * spread * tier;
          ctx.quadraticCurveTo(x + side * spread * tier * 0.23, branchY, tip, branchY + 1);
          ctx.quadraticCurveTo(x + side * spread * tier * 0.39, branchY + 3, x + side * spread * tier * 0.25, branchY + 1);
        }
        if (side === 1) ctx.quadraticCurveTo(x + spread * 0.35, y + 2, x - spread * 0.42, y + 2);
      }
      ctx.fill();
    }
  }
}

function buildRidgeContour(baseY, amp, stepX, seed) {
  const rng = createDeterministicRng(seed);
  const pts = [];
  for (let x = 0; x <= 1024 + stepX; x += stepX) {
    const cx = Math.min(1024, x);
    const wave = Math.sin(cx * 0.008 + seed) * amp * 0.65;
    const jitter = (pullDeterministicFloat(rng) - 0.5) * amp * 0.68;
    pts.push({ x: cx, y: Math.round(baseY - Math.abs(wave + jitter)) });
  }
  return pts;
}

import {
  paintWatercolorWashLayer,
  paintGouacheDabCluster,
  strokeInkContourPath,
  paintPaperGrainOverlay,
} from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';

const DEFAULT_SKY_STOPS = ['#5d7d8f', '#87aab8', '#bfd5db'];
