export function renderScene07BambooAqueduct(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 71;
  paintMountainMistBackdrop(ctx, { skyStops: ['#1b333d', '#295761', '#5a8b94'] }, seed, t);
  paintTeaWorkshopProps(ctx, { brazierX: 164, brazierY: 356, basketX: 68, basketY: 326, jarsX: 794, jarsY: 344, chuteX: 492, chuteY: 204 }, 0.68, t);
  drawStorybookCharacterRig(ctx, 'kenji', 714, 396, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 292, state.sora?.y || 416, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.35, pivotX: 260, streakCount: 96 }, seed, t);
}

export function getScene07Hotspots() {
  return AQUEDUCT_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene07Interaction(state, spot, equippedItem) {
  const toma = getVillager04TomaProfile();
  const kenji = getVillager06KenjiProfile();
  if (spot.id === 'aqueduct_collar') {
    const res = evaluatePuzzle07Beat('p07_b1_joint_peg', equippedItem?.id || 'brass_pin', state);
    state.dialogue = { speaker: toma.displayName, portrait: 'toma', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  if (spot.id === 'aqueduct_silt_screen') {
    const firstBeat = getPuzzle04AqueductGate()[0];
    const gateRes = evaluatePuzzle04Beat(firstBeat.id, equippedItem?.id || 'clear_joint');
    state.dialogue = { speaker: toma.displayName, portrait: 'toma', text: firstBeat.clueText };
    return { handled: true, mode: 'puzzle', result: gateRes };
  }
  state.dialogue = { speaker: spot.id === 'talk_kenji' ? kenji.displayName : spot.title, portrait: 'kenji', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const AQUEDUCT_HOTSPOTS = [
  { id: 'aqueduct_collar', verb: 'USE', title: 'Bamboo Flume Collar', pill: 'USE · Flume Collar', primary: true, x: 492, y: 204, boxW: 136, boxH: 64, pillX: 492, pillY: 122, inspectText: 'A swapped spruce wedge sits loose inside the fourth bamboo collar.' },
  { id: 'talk_kenji', verb: 'TALK', title: 'Lockkeeper Kenji', pill: 'TALK · Lockkeeper Kenji', primary: true, x: 714, y: 348, boxW: 82, boxH: 112, pillX: 714, pillY: 214, inspectText: 'Kenji watches storm runoff surge past the bamboo flume screen.' },
  { id: 'aqueduct_silt_screen', verb: 'USE', title: 'Woven Silt Basket', pill: 'USE · Silt Basket', primary: false, x: 598, y: 282, boxW: 72, boxH: 52, pillX: 598, pillY: 234, inspectText: 'A stamped broker tag lies trapped inside the muddy bamboo mesh.' },
  { id: 'aqueduct_node_three', verb: 'LOOK', title: 'Hollow Bamboo Span', pill: 'LOOK · Bamboo Span', primary: false, x: 356, y: 218, boxW: 94, boxH: 48, pillX: 356, pillY: 170, inspectText: 'Resonant hollow cane drops below normal flood cadence.' },
  { id: 'aqueduct_trestle', verb: 'LOOK', title: 'Cedar Trestle Post', pill: 'LOOK · Cedar Trestle', primary: false, x: 244, y: 312, boxW: 62, boxH: 98, pillX: 244, pillY: 242, inspectText: 'Tarred cedar uprights brace the elevated water trough.' },
  { id: 'aqueduct_stone_basin', verb: 'LOOK', title: 'Runoff Stone Basin', pill: 'LOOK · Stone Basin', primary: false, x: 668, y: 378, boxW: 96, boxH: 54, pillX: 668, pillY: 332, inspectText: 'Chiselled catch-basin splits supply between granary and canal.' },
  { id: 'aqueduct_fern_bank', verb: 'LOOK', title: 'Wet Gorge Ferns', pill: 'LOOK · Gorge Ferns', primary: false, x: 412, y: 356, boxW: 72, boxH: 48, pillX: 412, pillY: 312, inspectText: 'Rain-soaked fronds bow beneath constant gutter spray.' },
  { id: 'aqueduct_bridge_trail', verb: 'LOOK', title: 'Bridge Ridge Path', pill: 'LOOK · Bridge Path', primary: false, x: 112, y: 356, boxW: 82, boxH: 64, pillX: 112, pillY: 304, inspectText: 'Slick slate path leads back toward the waterwheel bridge.' },
  { id: 'aqueduct_canal_drop', verb: 'LOOK', title: 'Canal Spillway Drop', pill: 'LOOK · Canal Spillway', primary: false, x: 898, y: 318, boxW: 84, boxH: 88, pillX: 882, pillY: 248, inspectText: 'Steep stone chute feeds straight down to the main canal lock.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle07Beat } from '../puzzles/puzzle-07-bamboo-aqueduct.js';
import { getPuzzle04AqueductGate, evaluatePuzzle04Beat } from '../puzzles/puzzle-04-aqueduct-gate.js';
import { getVillager04TomaProfile } from '../villagers/villager-04-toma.js';
import { getVillager06KenjiProfile } from '../villagers/villager-06-kenji.js';
