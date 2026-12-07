export function renderScene17CanalLock(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 171;
  paintWaterwheelRiverGorge(ctx, { riverTop: 312, riverH: 192, wheelX: 248, wheelY: 332, wheelR: 64, seed }, 0.68, t);
  paintStoneBridgeArchway(ctx, 682, 168, 198, 196, seed + 4);
  paintWharfWeirFloodgate(ctx, 512, 266, Boolean(state.wharfState?.weirSealed), t);
  drawStorybookCharacterRig(ctx, 'kenji', 724, 386, { facing: -1, scale: 1.02 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 318, state.sora?.y || 396, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.28, pivotX: 168, streakCount: 98 }, seed, t);
}

export function getScene17Hotspots() {
  return CANAL_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene17Interaction(state, spot, equippedItem) {
  const kenji = getVillager06KenjiProfile();
  if (spot.id === 'canal_lock_pawl' || spot.id === 'canal_weir_chest') {
    const token = spot.id === 'canal_weir_chest' ? 'weir_key' : (equippedItem?.id || 'mill_gear_key');
    const beatId = spot.id === 'canal_weir_chest' ? 'p11_b5_lock_pin' : 'p11_b4_lock_chain';
    const res = evaluatePuzzle11Beat(beatId, token, state);
    state.dialogue = { speaker: kenji.displayName, portrait: 'kenji', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: kenji.displayName, portrait: 'kenji', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const CANAL_HOTSPOTS = [
  { id: 'canal_lock_pawl', verb: 'USE', title: 'Jammed Canal Pawl', pill: 'USE · Canal Pawl', primary: true, x: 512, y: 266, boxW: 112, boxH: 138, pillX: 512, pillY: 146, inspectText: 'Working Matsu’s spline key clears jammed cedar drift from the iron lock tooth.' },
  { id: 'canal_weir_chest', verb: 'USE', title: 'Lockhouse Bronze Chest', pill: 'USE · Bronze Chest', primary: true, x: 786, y: 312, boxW: 78, boxH: 64, pillX: 786, pillY: 224, inspectText: 'Tempered bronze Weir Key rests inside Kenji’s salt-proof lockbox.' },
  { id: 'talk_kenji_canal', verb: 'TALK', title: 'Lockkeeper Kenji', pill: 'TALK · Lockkeeper Kenji', primary: false, x: 724, y: 338, boxW: 82, boxH: 112, pillX: 724, pillY: 204, inspectText: 'Kenji guards the bronze weir key until the lock pawl clears.' },
  { id: 'canal_jade_pillar', verb: 'USE', title: 'Submerged Jade Pillar', pill: 'USE · Jade Pillar', primary: false, x: 374, y: 318, boxW: 68, boxH: 88, pillX: 374, pillY: 248, inspectText: 'Jade token reveals six inches of deliberate upstream water diversion.' },
  { id: 'canal_sluice_wheel', verb: 'LOOK', title: 'Auxiliary Lock Wheel', pill: 'LOOK · Lock Wheel', primary: false, x: 248, y: 332, boxW: 116, boxH: 116, pillX: 248, pillY: 238, inspectText: 'Cedar paddles spin fast under fourth-bell monsoon surge.' },
  { id: 'canal_drift_timber', verb: 'LOOK', title: 'Caught Cedar Drift', pill: 'LOOK · Drift Timber', primary: false, x: 438, y: 368, boxW: 78, boxH: 48, pillX: 438, pillY: 322, inspectText: 'Broken aqueduct spruce wedges floated down to foul the gate.' },
  { id: 'canal_stone_coping', verb: 'LOOK', title: 'Granite Lock Coping', pill: 'LOOK · Granite Coping', primary: false, x: 112, y: 298, boxW: 86, boxH: 52, pillX: 112, pillY: 252, inspectText: 'Chiselled granite depth markings resist centuries of surge.' },
  { id: 'canal_aqueduct_arch', verb: 'LOOK', title: 'Aqueduct Upper Arch', pill: 'LOOK · Aqueduct Arch', primary: false, x: 162, y: 214, boxW: 84, boxH: 76, pillX: 162, pillY: 158, inspectText: 'Bamboo flume drops storm water down from the upper ridge.' },
  { id: 'canal_tower_stair', verb: 'LOOK', title: 'Watchtower Stair', pill: 'LOOK · Tower Stair', primary: false, x: 924, y: 288, boxW: 72, boxH: 98, pillX: 904, pillY: 214, inspectText: 'Stone steps climb upward toward Bell-Watch Juro’s lookout.' },
];

import { paintWaterwheelRiverGorge, paintWharfWeirFloodgate } from '../art/art-waterwheel-river.js';
import { paintStoneBridgeArchway } from '../art/art-stone-masonry.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle11Beat } from '../puzzles/puzzle-11-canal-watch.js';
import { getVillager06KenjiProfile } from '../villagers/villager-06-kenji.js';
