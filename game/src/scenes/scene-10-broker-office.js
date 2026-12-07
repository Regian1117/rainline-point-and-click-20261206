export function renderScene10BrokerOffice(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 101;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 472 }, ['#241b17', '#3a2a22', '#1c191f'], seed);
  paintCedarEavesArchitecture(ctx, { pivotX: 480, edgeX: 300, edgeY: 162, seed }, 0.78, t);
  paintTeaWorkshopProps(ctx, { brazierX: 736, brazierY: 344, basketX: 92, basketY: 318, jarsX: 492, jarsY: 336 }, 0.82, t);
  paintLanternWaterReflections(ctx, [{ x: 214, y: 382, radius: 112, color: '#ffbd59', alpha: 0.24 }], 356, seed, t);
  drawStorybookCharacterRig(ctx, 'kazu', 778, 404, { facing: -1, scale: 1.0, glaring: true });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 298, state.sora?.y || 422, { facing: 1, scale: 1.06 });
}

export function getScene10Hotspots() {
  return OFFICE_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene10Interaction(state, spot, equippedItem) {
  const rin = getVillager01RinProfile();
  const kazu = getVillager02KazuProfile();
  if (spot.id === 'office_wax_receipt') {
    const res = evaluatePuzzle08Beat('p08_b1_wax_counterfeit', equippedItem?.id || 'vermilion_seal', state);
    state.dialogue = { speaker: rin.displayName, portrait: 'rin', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'talk_kazu_office' ? kazu.displayName : spot.title, portrait: 'kazu', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const OFFICE_HOTSPOTS = [
  { id: 'office_wax_receipt', verb: 'USE', title: 'Cold Wax Receipt', pill: 'USE · Wax Receipt', primary: true, x: 468, y: 302, boxW: 96, boxH: 64, pillX: 468, pillY: 224, inspectText: 'Kazu’s counterfeit cinnabar seal misses the left river-wave crane notch.' },
  { id: 'talk_kazu_office', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 778, y: 354, boxW: 82, boxH: 112, pillX: 778, pillY: 222, inspectText: 'Kazu tries shielding his double-column ledger drawer.' },
  { id: 'office_abacus_scroll', verb: 'LOOK', title: 'Overwritten Abacus Scroll', pill: 'LOOK · Abacus Scroll', primary: false, x: 566, y: 296, boxW: 84, boxH: 56, pillX: 566, pillY: 246, inspectText: 'Four erased barge rebates match the courtyard carved wall.' },
  { id: 'office_locked_drawer', verb: 'USE', title: 'Bond Desk Drawer', pill: 'USE · Desk Drawer', primary: false, x: 616, y: 356, boxW: 78, boxH: 54, pillX: 616, pillY: 308, inspectText: 'Six pawned mill-hand promissory slips rest inside the locked cabinet.' },
  { id: 'office_inkstone', verb: 'LOOK', title: 'Damp Slate Inkstone', pill: 'LOOK · Inkstone', primary: false, x: 374, y: 326, boxW: 54, boxH: 44, pillX: 374, pillY: 282, inspectText: 'Fresh rice-soot ink smeared hurriedly before the third storm bell.' },
  { id: 'office_brazier', verb: 'USE', title: 'Office Charcoal Brazier', pill: 'USE · Brazier', primary: false, x: 736, y: 344, boxW: 52, boxH: 44, pillX: 736, pillY: 296, inspectText: 'Brazier heat dries fresh counterfeit receipts quickly.' },
  { id: 'office_crates', verb: 'LOOK', title: 'Sample Chest Rack', pill: 'LOOK · Chest Rack', primary: false, x: 112, y: 328, boxW: 82, boxH: 56, pillX: 112, pillY: 276, inspectText: 'Empty sample tea chests stacked neatly behind the clerk screen.' },
  { id: 'office_lantern', verb: 'LOOK', title: 'Desk Paper Lantern', pill: 'LOOK · Desk Lantern', primary: false, x: 214, y: 166, boxW: 44, boxH: 52, pillX: 214, pillY: 118, inspectText: 'Warm candlelight illuminates scratched freight margins.' },
  { id: 'office_granary_door', verb: 'LOOK', title: 'Granary Rear Door', pill: 'LOOK · Granary Door', primary: false, x: 912, y: 296, boxW: 76, boxH: 102, pillX: 892, pillY: 218, inspectText: 'Side door connects directly to the stone granary lane.' },
];

import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle08Beat } from '../puzzles/puzzle-08-broker-office.js';
import { getVillager02KazuProfile } from '../villagers/villager-02-kazu.js';
import { getVillager01RinProfile } from '../villagers/villager-01-rin.js';
