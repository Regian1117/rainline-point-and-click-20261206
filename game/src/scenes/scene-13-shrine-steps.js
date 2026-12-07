export function renderScene13ShrineSteps(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 131;
  paintMountainMistBackdrop(ctx, { skyStops: ['#1c2838', '#2a3e52', '#4c6578'] }, seed, t);
  paintMossyStoneMasonryWall(ctx, { x: 274, y: 156, w: 196, h: 192 }, state.cascade?.washProgress || 0.85, seed);
  paintWetSlateFlagstones(ctx, 348, 504, seed + 8);
  paintEmeraldStoneGlowPool(ctx, 372, 366, 0.88, t);
  drawStorybookCharacterRig(ctx, 'mei', 694, 396, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 286, state.sora?.y || 418, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.32, pivotX: 220, streakCount: 96 }, seed, t);
}

export function getScene13Hotspots() {
  return SHRINE_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene13Interaction(state, spot, equippedItem) {
  const mei = getVillager09MeiProfile();
  if (spot.id === 'shrine_third_step' || spot.id === 'shrine_oath_tablet') {
    const res = evaluatePuzzle09Beat('p09_b4_shrine_moss', equippedItem?.id || 'jade_token', state);
    state.dialogue = { speaker: mei.displayName, portrait: 'mei', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: mei.displayName, portrait: 'mei', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const SHRINE_HOTSPOTS = [
  { id: 'shrine_third_step', verb: 'LOOK', title: 'Third Shrine Riser', pill: 'LOOK · Shrine Riser', primary: true, x: 372, y: 318, boxW: 146, boxH: 64, pillX: 372, pillY: 242, inspectText: 'Washed moss exposes founder covenant lines banning private storm tolls.' },
  { id: 'talk_mei_shrine', verb: 'TALK', title: 'Archivist Mei', pill: 'TALK · Archivist Mei', primary: true, x: 694, y: 348, boxW: 82, boxH: 112, pillX: 694, pillY: 214, inspectText: 'Mei holds paper rubbings of the emerald valley covenant.' },
  { id: 'shrine_oath_tablet', verb: 'USE', title: 'Founder Oath Tablet', pill: 'USE · Oath Tablet', primary: false, x: 372, y: 224, boxW: 116, boxH: 88, pillX: 372, pillY: 148, inspectText: 'Triangular mason chisel marks match both courtyard and guild hall stones.' },
  { id: 'shrine_lantern_post', verb: 'LOOK', title: 'Carved Stone Lantern', pill: 'LOOK · Stone Lantern', primary: false, x: 186, y: 274, boxW: 54, boxH: 96, pillX: 186, pillY: 204, inspectText: 'Granite fire-box shields warm tallow flame from gusts.' },
  { id: 'shrine_fern_alcove', verb: 'LOOK', title: 'Mossy Fern Alcove', pill: 'LOOK · Fern Alcove', primary: false, x: 526, y: 296, boxW: 78, boxH: 68, pillX: 526, pillY: 242, inspectText: 'Emerald moss thrives where mountain spray meets old chisel work.' },
  { id: 'shrine_offering_bowl', verb: 'LOOK', title: 'Rain Catch Bowl', pill: 'LOOK · Rain Bowl', primary: false, x: 468, y: 356, boxW: 52, boxH: 44, pillX: 468, pillY: 312, inspectText: 'Stone basin brims with clear monsoon rainwater.' },
  { id: 'shrine_cedar_torii', verb: 'LOOK', title: 'Weathered Cedar Arch', pill: 'LOOK · Cedar Arch', primary: false, x: 122, y: 188, boxW: 84, boxH: 128, pillX: 122, pillY: 110, inspectText: 'Unpainted mountain cedar stands darkened by centuries of rain.' },
  { id: 'shrine_alley_path', verb: 'LOOK', title: 'Lantern Alley Return', pill: 'LOOK · Lantern Alley', primary: false, x: 86, y: 404, boxW: 82, boxH: 54, pillX: 86, pillY: 356, inspectText: 'Wet flagstones descend back into Lantern Alley.' },
  { id: 'shrine_cistern_gate', verb: 'LOOK', title: 'Cistern Vault Gate', pill: 'LOOK · Cistern Gate', primary: false, x: 896, y: 312, boxW: 78, boxH: 96, pillX: 876, pillY: 238, inspectText: 'Low stone arch leads down to the deep cistern reservoir.' },
];

import { paintMossyStoneMasonryWall, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintEmeraldStoneGlowPool } from '../art/art-lantern-reflections.js';
import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle09Beat } from '../puzzles/puzzle-09-lantern-alley.js';
import { getVillager09MeiProfile } from '../villagers/villager-09-mei.js';
