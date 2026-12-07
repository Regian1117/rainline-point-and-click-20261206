export function renderScene11LanternAlley(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 111;
  paintCedarEavesArchitecture(ctx, { pivotX: 520, edgeX: 334, edgeY: 192, seed }, 0.9, t);
  paintStoneBridgeArchway(ctx, 738, 178, 178, 198, seed + 6);
  paintWetSlateFlagstones(ctx, 354, 504, seed + 12);
  paintLanternWaterReflections(ctx, [{ x: 468, y: 408, radius: 138, color: '#ffbe55', alpha: 0.3 }], 360, seed, t);
  drawStorybookCharacterRig(ctx, 'hana', 686, 404, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 318, state.sora?.y || 428, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.44, pivotX: 290, streakCount: 98 }, seed, t);
}

export function getScene11Hotspots() {
  return ALLEY_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene11Interaction(state, spot, equippedItem) {
  const hana = getVillager07HanaProfile();
  const saki = getVillager05SakiProfile();
  if (spot.id === 'alley_crooked_lantern') {
    const res = evaluatePuzzle09Beat('p09_b1_eaves_lantern', equippedItem?.id || 'brass_pin', state);
    state.dialogue = { speaker: hana.displayName, portrait: 'hana', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'alley_hemp_cord' ? saki.displayName : spot.title, portrait: 'saki', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const ALLEY_HOTSPOTS = [
  { id: 'alley_crooked_lantern', verb: 'USE', title: 'Swinging Alley Lantern', pill: 'USE · Alley Lantern', primary: true, x: 214, y: 166, boxW: 54, boxH: 58, pillX: 214, pillY: 110, inspectText: 'Pinning the crooked paper lantern aims light straight onto a porter chalk arrow.' },
  { id: 'alley_puddle_mirror', verb: 'LOOK', title: 'Rainwater Puddle Mirror', pill: 'LOOK · Puddle Mirror', primary: true, x: 468, y: 408, boxW: 124, boxH: 54, pillX: 468, pillY: 344, inspectText: 'Inverted sign reflection names Shed Seven beside the shrine stair.' },
  { id: 'talk_hana_alley', verb: 'TALK', title: 'Tea-Sorter Hana', pill: 'TALK · Tea-Sorter Hana', primary: false, x: 686, y: 356, boxW: 82, boxH: 112, pillX: 686, pillY: 224, inspectText: 'Hana points toward the crooked eaves lantern shadow.' },
  { id: 'alley_hemp_cord', verb: 'LOOK', title: 'Snapped Green Hemp', pill: 'LOOK · Green Hemp', primary: false, x: 582, y: 318, boxW: 56, boxH: 48, pillX: 582, pillY: 270, inspectText: 'Torn green braid matches the missing ferry crate bindings.' },
  { id: 'alley_shed_seven', verb: 'LOOK', title: 'Shed Seven Latch', pill: 'LOOK · Shed Seven', primary: false, x: 816, y: 288, boxW: 86, boxH: 98, pillX: 816, pillY: 216, inspectText: 'Timber shed concealed behind wet lane arches.' },
  { id: 'alley_slate_drain', verb: 'LOOK', title: 'Alley Drain Channel', pill: 'LOOK · Drain Channel', primary: false, x: 356, y: 392, boxW: 78, boxH: 44, pillX: 356, pillY: 348, inspectText: 'Runoff carries green hemp fibers down toward the ferry pier.' },
  { id: 'alley_arch_wall', verb: 'LOOK', title: 'Chalk Arrow Masonry', pill: 'LOOK · Chalk Arrow', primary: false, x: 142, y: 278, boxW: 76, boxH: 72, pillX: 142, pillY: 224, inspectText: 'Faint porter chalk arrow points north toward the stone shrine.' },
  { id: 'alley_shrine_steps', verb: 'LOOK', title: 'Shrine Stone Steps', pill: 'LOOK · Shrine Steps', primary: false, x: 924, y: 294, boxW: 72, boxH: 102, pillX: 904, pillY: 218, inspectText: 'Mossy steps ascend toward the valley founder shrine.' },
  { id: 'alley_ferry_gate', verb: 'LOOK', title: 'Ferry Harbor Gate', pill: 'LOOK · Ferry Gate', primary: false, x: 76, y: 348, boxW: 76, boxH: 74, pillX: 76, pillY: 290, inspectText: 'Arched gate descends back to Saki’s river landing.' },
];

import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintStoneBridgeArchway, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle09Beat } from '../puzzles/puzzle-09-lantern-alley.js';
import { getVillager07HanaProfile } from '../villagers/villager-07-hana.js';
import { getVillager05SakiProfile } from '../villagers/villager-05-saki.js';
