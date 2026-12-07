export function renderScene15RoasteryHearth(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 151;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 472 }, ['#29160c', '#4d2b15', '#21130b'], seed);
  paintHangingTeaLantern(ctx, 266, 102, 0.94, t);
  paintHangingTeaLantern(ctx, 756, 102, 0.94, t);
  paintRadialLanternBloom(ctx, 488, 304, 210, '#ff8e36', 0.44);
  paintTeaWorkshopProps(ctx, { brazierX: 488, brazierY: 328, basketX: 88, basketY: 312, jarsX: 786, jarsY: 334 }, 0.94, t);
  drawStorybookCharacterRig(ctx, 'goro', 672, 396, { facing: -1, scale: 1.02 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 298, state.sora?.y || 408, { facing: 1, scale: 1.06 });
}

export function getScene15Hotspots() {
  return ROASTERY_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene15Interaction(state, spot, equippedItem) {
  const goro = getVillager08GoroProfile();
  const matsu = getVillager03MatsuProfile();
  if (spot.id === 'roastery_brazier_oil') {
    const res = evaluatePuzzle10Beat('p10_b1_brazier_steam', equippedItem?.id || 'amber_flask', state);
    state.dialogue = { speaker: goro.displayName, portrait: 'goro', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'roastery_rice_ink' ? matsu.displayName : goro.displayName, portrait: 'goro', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const ROASTERY_HOTSPOTS = [
  { id: 'roastery_brazier_oil', verb: 'USE', title: 'Roastery Charcoal Brazier', pill: 'USE · Charcoal Brazier', primary: true, x: 488, y: 328, boxW: 68, boxH: 52, pillX: 488, pillY: 248, inspectText: 'Warming the amber camellia flask beside charcoal thins oil for rusted bearings.' },
  { id: 'roastery_rice_ink', verb: 'USE', title: 'Copper Steam Kettle', pill: 'USE · Steam Kettle', primary: true, x: 564, y: 304, boxW: 54, boxH: 48, pillX: 564, pillY: 222, inspectText: 'Tea steam wakes Matsu’s hidden rice-ink endorsement on the River Charter.' },
  { id: 'talk_goro_roastery', verb: 'TALK', title: 'Roaster Goro', pill: 'TALK · Roaster Goro', primary: false, x: 672, y: 348, boxW: 82, boxH: 112, pillX: 672, pillY: 214, inspectText: 'Goro stirs pine charcoal beneath two copper tea roasting pans.' },
  { id: 'roastery_harvest_bins', verb: 'LOOK', title: 'First-Flush Roast Bins', pill: 'LOOK · Roast Bins', primary: false, x: 118, y: 328, boxW: 88, boxH: 56, pillX: 118, pillY: 278, inspectText: 'Crisp autumn leaves smell warm and dry with zero storm mold.' },
  { id: 'roastery_oil_press', verb: 'LOOK', title: 'Camellia Seed Press', pill: 'LOOK · Oil Press', primary: false, x: 786, y: 334, boxW: 72, boxH: 54, pillX: 786, pillY: 282, inspectText: 'Heavy cedar lever presses golden oil from roasted tea seeds.' },
  { id: 'roastery_lantern_left', verb: 'LOOK', title: 'West Hearth Lantern', pill: 'LOOK · Hearth Lantern', primary: false, x: 266, y: 102, boxW: 46, boxH: 52, pillX: 266, pillY: 62, inspectText: 'Amber paper shade softens charcoal glare across the timber floor.' },
  { id: 'roastery_charcoal_hod', verb: 'LOOK', title: 'Pine Charcoal Hod', pill: 'LOOK · Charcoal Hod', primary: false, x: 404, y: 356, boxW: 56, boxH: 44, pillX: 404, pillY: 312, inspectText: 'Dry split pine billets keep hearth heat even through squalls.' },
  { id: 'roastery_loft_stair', verb: 'LOOK', title: 'Elder Loft Stair', pill: 'LOOK · Loft Stair', primary: false, x: 96, y: 248, boxW: 76, boxH: 98, pillX: 96, pillY: 184, inspectText: 'Warm cedar steps ascend straight into Elder Matsu’s sorting loft.' },
  { id: 'roastery_guild_door', verb: 'LOOK', title: 'Guild Hall Arcade', pill: 'LOOK · Guild Arcade', primary: false, x: 912, y: 298, boxW: 76, boxH: 102, pillX: 892, pillY: 222, inspectText: 'Covered colonnade leads eastward toward the valley Guild Hall.' },
];

import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer, paintRadialLanternBloom } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle10Beat } from '../puzzles/puzzle-10-roastery-hearth.js';
import { getVillager08GoroProfile } from '../villagers/villager-08-goro.js';
import { getVillager03MatsuProfile } from '../villagers/villager-03-matsu.js';
