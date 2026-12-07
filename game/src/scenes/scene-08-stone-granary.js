export function renderScene08StoneGranary(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 81;
  paintCedarEavesArchitecture(ctx, { pivotX: 610, edgeX: 396, edgeY: 196, seed }, 0.8, t);
  paintMossyStoneMasonryWall(ctx, { x: 248, y: 172, w: 204, h: 184 }, state.cascade?.washProgress || 0.78, seed);
  paintWetSlateFlagstones(ctx, 356, 504, seed + 4);
  paintLanternWaterReflections(ctx, [{ x: 214, y: 386, radius: 116, color: '#ffbe55', alpha: 0.25 }], 360, seed, t);
  drawStorybookCharacterRig(ctx, 'juro', 716, 404, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 312, state.sora?.y || 432, { facing: 1, scale: 1.06 });
}

export function getScene08Hotspots() {
  return GRANARY_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene08Interaction(state, spot, equippedItem) {
  const juro = getVillager10JuroProfile();
  const mei = getVillager09MeiProfile();
  if (spot.id === 'granary_rafter') {
    const res = evaluatePuzzle07Beat('p07_b4_granary_beam', equippedItem?.id || 'dry_ledger', state);
    state.dialogue = { speaker: juro.displayName, portrait: 'juro', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'granary_sill' ? mei.displayName : spot.title, portrait: 'mei', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const GRANARY_HOTSPOTS = [
  { id: 'granary_rafter', verb: 'LOOK', title: 'High Cedar Rafter Dust', pill: 'LOOK · Cedar Rafter', primary: true, x: 350, y: 146, boxW: 138, boxH: 52, pillX: 350, pillY: 96, inspectText: 'Thick dry summer dust rests untouched twelve inches above sack level.' },
  { id: 'granary_sill', verb: 'LOOK', title: 'Carved Stone Sill', pill: 'LOOK · Stone Sill', primary: true, x: 350, y: 342, boxW: 164, boxH: 56, pillX: 350, pillY: 288, inspectText: 'Washed stone threshold lists twelve monthly sacks for widow mill-hands.' },
  { id: 'talk_juro', verb: 'TALK', title: 'Bell-Watch Juro', pill: 'TALK · Bell-Watch Juro', primary: false, x: 716, y: 354, boxW: 82, boxH: 112, pillX: 716, pillY: 224, inspectText: 'Juro checks dry sack seams beside the stone granary threshold.' },
  { id: 'granary_rice_sacks', verb: 'LOOK', title: 'Hemp Grain Sacks', pill: 'LOOK · Grain Sacks', primary: false, x: 552, y: 334, boxW: 86, boxH: 64, pillX: 552, pillY: 282, inspectText: 'Crisp dry burlap proves zero monsoon flood reached the storeroom.' },
  { id: 'granary_iron_lock', verb: 'USE', title: 'Granary Padlock', pill: 'USE · Granary Lock', primary: false, x: 118, y: 274, boxW: 58, boxH: 64, pillX: 118, pillY: 224, inspectText: 'Guild seal lock guards reserve autumn grain.' },
  { id: 'granary_tally_slate', verb: 'LOOK', title: 'Doorpost Tally Slate', pill: 'LOOK · Tally Slate', primary: false, x: 468, y: 244, boxW: 68, boxH: 68, pillX: 468, pillY: 194, inspectText: 'Original chiselled sack tallies match the guild registry.' },
  { id: 'granary_lantern', verb: 'LOOK', title: 'Eaves Store Lantern', pill: 'LOOK · Store Lantern', primary: false, x: 214, y: 166, boxW: 44, boxH: 52, pillX: 214, pillY: 118, inspectText: 'Warm glow highlights dry mortar along the upper beam.' },
  { id: 'granary_drain', verb: 'LOOK', title: 'Outer Stone Drain', pill: 'LOOK · Stone Drain', primary: false, x: 842, y: 396, boxW: 84, boxH: 48, pillX: 842, pillY: 348, inspectText: 'Outer stone channel stayed clear of mud throughout storm bells.' },
  { id: 'granary_office_lane', verb: 'LOOK', title: 'Broker Office Lane', pill: 'LOOK · Office Lane', primary: false, x: 924, y: 288, boxW: 72, boxH: 96, pillX: 904, pillY: 214, inspectText: 'Cobble alley winds straight toward Kazu’s ledger office.' },
];

import { paintMossyStoneMasonryWall, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle07Beat } from '../puzzles/puzzle-07-bamboo-aqueduct.js';
import { getVillager10JuroProfile } from '../villagers/villager-10-juro.js';
import { getVillager09MeiProfile } from '../villagers/villager-09-mei.js';
