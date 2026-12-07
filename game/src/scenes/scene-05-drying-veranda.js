export function renderScene05DryingVeranda(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 51;
  paintMountainMistBackdrop(ctx, { skyStops: ['#2b2016', '#283d4a', '#557380'] }, seed, t);
  paintCedarEavesArchitecture(ctx, { pivotX: 620, edgeX: 412, edgeY: 224, seed }, 0.85, t);
  paintTeaWorkshopProps(ctx, { brazierX: 214, brazierY: 348, basketX: 88, basketY: 318, jarsX: 460, jarsY: 344, chuteX: 628, chuteY: 162 }, 0.85, t);
  drawStorybookCharacterRig(ctx, 'toma', 718, 412, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 344, state.sora?.y || 434, { facing: 1, scale: 1.06 });
}

export function getScene05Hotspots() {
  return VERANDA_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene05Interaction(state, spot, equippedItem) {
  const toma = getVillager04TomaProfile();
  const hana = getVillager07HanaProfile();
  if (spot.id === 'veranda_rack_3') {
    const res = evaluatePuzzle05Beat('p05_b1_rack_tilt', equippedItem?.id || 'veranda_rack_tilt', state);
    state.dialogue = { speaker: hana.displayName, portrait: 'hana', text: hana.defaultLine };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'talk_toma' ? toma.displayName : spot.title, portrait: 'toma', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const VERANDA_HOTSPOTS = [
  { id: 'veranda_rack_3', verb: 'USE', title: 'Tilted Drying Rack', pill: 'USE · Drying Rack', primary: true, x: 312, y: 274, boxW: 112, boxH: 88, pillX: 312, pillY: 196, inspectText: 'Tray three sits wedged six inches toward the outer monsoon drip line.' },
  { id: 'talk_toma', verb: 'TALK', title: 'Mill-Hand Toma', pill: 'TALK · Mill-Hand Toma', primary: true, x: 718, y: 362, boxW: 78, boxH: 112, pillX: 718, pillY: 224, inspectText: tomaQuote() },
  { id: 'veranda_salt_mat', verb: 'LOOK', title: 'Salt-Ring Bamboo Mat', pill: 'LOOK · Salt Ring Mat', primary: false, x: 468, y: 342, boxW: 86, boxH: 52, pillX: 468, pillY: 294, inspectText: 'Dry silver needles contrast sharply against splash-ringed edges.' },
  { id: 'veranda_bale_seal', verb: 'USE', title: 'Waxed Tea Baskets', pill: 'USE · Tea Baskets', primary: false, x: 118, y: 338, boxW: 86, boxH: 48, pillX: 118, pillY: 288, inspectText: 'Twelve sealed guild baskets rest dry inside cedar eaves shadow.' },
  { id: 'veranda_eaves_beam', verb: 'LOOK', title: 'Cedar Drip Beam', pill: 'LOOK · Cedar Beam', primary: false, x: 412, y: 196, boxW: 94, boxH: 48, pillX: 412, pillY: 146, inspectText: 'Carved timber marks indicate dry-shadow clearances.' },
  { id: 'veranda_brazier', verb: 'USE', title: 'Warming Brazier', pill: 'USE · Brazier', primary: false, x: 214, y: 348, boxW: 52, boxH: 44, pillX: 214, pillY: 300, inspectText: 'Glowing embers draw damp mist out of fresh leaf trays.' },
  { id: 'veranda_jars', verb: 'LOOK', title: 'Pressed Leaf Jars', pill: 'LOOK · Leaf Jars', primary: false, x: 460, y: 344, boxW: 58, boxH: 42, pillX: 460, pillY: 298, inspectText: 'Glazed jars hold dry sample leaves for clerk audit.' },
  { id: 'veranda_step_stone', verb: 'LOOK', title: 'Veranda Slate Step', pill: 'LOOK · Slate Step', primary: false, x: 618, y: 424, boxW: 92, boxH: 44, pillX: 618, pillY: 382, inspectText: 'Rainwater marks trace the exact eaves drip boundary.' },
  { id: 'veranda_terrace_gate', verb: 'LOOK', title: 'Upper Terrace Path', pill: 'LOOK · Terrace Path', primary: false, x: 882, y: 316, boxW: 78, boxH: 94, pillX: 862, pillY: 244, inspectText: 'Stone steps climb upward toward Hana’s tea terrace.' },
];

function tomaQuote() {
  return 'Toma keeps watch beside the sheltered drying trays.';
}

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle05Beat } from '../puzzles/puzzle-05-veranda-drying.js';
import { getVillager04TomaProfile } from '../villagers/villager-04-toma.js';
import { getVillager07HanaProfile } from '../villagers/villager-07-hana.js';
