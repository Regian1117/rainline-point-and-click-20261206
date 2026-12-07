export function renderScene14CisternVault(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 141;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 312 }, ['#18262e', '#111b22', '#0b1217'], seed);
  paintMossyStoneMasonryWall(ctx, { x: 224, y: 128, w: 192, h: 196 }, state.cascade?.washProgress || 0.8, seed);
  paintWaterwheelRiverGorge(ctx, { riverTop: 332, riverH: 172, wheelX: 784, wheelY: 344, wheelR: 58, seed }, 0.52, t);
  paintLanternWaterReflections(ctx, [{ x: 320, y: 392, radius: 132, color: '#6ff2c8', alpha: 0.25 }], 344, seed, t);
  drawStorybookCharacterRig(ctx, 'juro', 664, 386, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 292, state.sora?.y || 396, { facing: 1, scale: 1.06 });
}

export function getScene14Hotspots() {
  return CISTERN_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene14Interaction(state, spot, equippedItem) {
  const juro = getVillager10JuroProfile();
  const kenji = getVillager06KenjiProfile();
  if (spot.id === 'cistern_third_rung') {
    const res = evaluatePuzzle06Beat('p06_b4_cistern_notch', equippedItem?.id || 'jade_token', state);
    state.dialogue = { speaker: juro.displayName, portrait: 'juro', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'cistern_valve' ? kenji.displayName : juro.displayName, portrait: 'juro', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const CISTERN_HOTSPOTS = [
  { id: 'cistern_third_rung', verb: 'USE', title: 'Third Cistern Gauge', pill: 'USE · Cistern Gauge', primary: true, x: 320, y: 274, boxW: 126, boxH: 82, pillX: 320, pillY: 184, inspectText: 'Jade token seats cleanly into the third rung—proving runoff bypassed the well.' },
  { id: 'cistern_valve', verb: 'USE', title: 'Bronze Overflow Valve', pill: 'USE · Overflow Valve', primary: true, x: 784, y: 344, boxW: 112, boxH: 102, pillX: 784, pillY: 214, inspectText: 'Locking the bronze overflow collar seals lower tea vaults from flood surge.' },
  { id: 'talk_juro_cistern', verb: 'TALK', title: 'Bell-Watch Juro', pill: 'TALK · Bell-Watch Juro', primary: false, x: 664, y: 338, boxW: 82, boxH: 112, pillX: 664, pillY: 204, inspectText: 'Juro measures storm depth against ancient mossy watermarks.' },
  { id: 'cistern_spillway', verb: 'LOOK', title: 'Northern Spillway Rim', pill: 'LOOK · Spillway Rim', primary: false, x: 486, y: 294, boxW: 96, boxH: 52, pillX: 486, pillY: 246, inspectText: 'Water crest stopped two inches below the northern stone lip.' },
  { id: 'cistern_stone_pillar', verb: 'LOOK', title: 'Vault Support Pillar', pill: 'LOOK · Vault Pillar', primary: false, x: 162, y: 234, boxW: 64, boxH: 138, pillX: 162, pillY: 146, inspectText: 'Damp granite arch echoes steadily with falling storm drops.' },
  { id: 'cistern_echo_grate', verb: 'LOOK', title: 'Courtyard Intake Grate', pill: 'LOOK · Intake Grate', primary: false, x: 582, y: 196, boxW: 72, boxH: 54, pillX: 582, pillY: 148, inspectText: 'Upper stone intake channels courtyard wash into the reservoir.' },
  { id: 'cistern_moss_seam', verb: 'LOOK', title: 'Emerald Moss Band', pill: 'LOOK · Moss Band', primary: false, x: 266, y: 312, boxW: 86, boxH: 48, pillX: 266, pillY: 264, inspectText: 'Sharp moss edge preserves historic storm surge heights.' },
  { id: 'cistern_kiln_stair', verb: 'LOOK', title: 'Kiln Cellar Passage', pill: 'LOOK · Kiln Passage', primary: false, x: 88, y: 312, boxW: 76, boxH: 96, pillX: 88, pillY: 242, inspectText: 'Low vaulted archway returns to Roaster Goro’s kiln cellar.' },
  { id: 'cistern_shrine_stair', verb: 'LOOK', title: 'Shrine Stone Stair', pill: 'LOOK · Shrine Stair', primary: false, x: 924, y: 288, boxW: 72, boxH: 98, pillX: 904, pillY: 214, inspectText: 'Damp stair ascends toward Archivist Mei at the shrine.' },
];

import { paintMossyStoneMasonryWall } from '../art/art-stone-masonry.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { paintWaterwheelRiverGorge } from '../art/art-waterwheel-river.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle06Beat } from '../puzzles/puzzle-06-kiln-cellar.js';
import { getVillager10JuroProfile } from '../villagers/villager-10-juro.js';
import { getVillager06KenjiProfile } from '../villagers/villager-06-kenji.js';
