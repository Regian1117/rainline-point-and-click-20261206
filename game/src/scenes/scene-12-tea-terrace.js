export function renderScene12TeaTerrace(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 121;
  paintMountainMistBackdrop(ctx, { skyStops: ['#1c3631', '#2f5d52', '#709e8f'], teaRow: '#336c55' }, seed, t);
  paintTeaWorkshopProps(ctx, { brazierX: 162, brazierY: 356, basketX: 74, basketY: 326, jarsX: 774, jarsY: 354, chuteX: 508, chuteY: 224 }, 0.72, t);
  drawStorybookCharacterRig(ctx, 'hana', 694, 402, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 298, state.sora?.y || 422, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.3, pivotX: 180, streakCount: 94 }, seed, t);
}

export function getScene12Hotspots() {
  return TERRACE_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene12Interaction(state, spot, equippedItem) {
  const hana = getVillager07HanaProfile();
  if (spot.id === 'terrace_gutter') {
    const res = evaluatePuzzle05Beat('p05_b4_terrace_channel', equippedItem?.id || 'brass_pin', state);
    state.dialogue = { speaker: hana.displayName, portrait: 'hana', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: hana.displayName, portrait: 'hana', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const TERRACE_HOTSPOTS = [
  { id: 'terrace_gutter', verb: 'USE', title: 'Upper Terrace Spillway', pill: 'USE · Terrace Spillway', primary: true, x: 508, y: 224, boxW: 124, boxH: 62, pillX: 508, pillY: 146, inspectText: 'A pine wedge diverts rainwater downward toward the courtyard loading stall.' },
  { id: 'talk_hana_terrace', verb: 'TALK', title: 'Tea-Sorter Hana', pill: 'TALK · Tea-Sorter Hana', primary: true, x: 694, y: 352, boxW: 82, boxH: 112, pillX: 694, pillY: 222, inspectText: 'Hana inspects upper ridge tea bushes along the fourth terrace row.' },
  { id: 'terrace_boundary_stake', verb: 'USE', title: 'Jade Boundary Stake', pill: 'USE · Boundary Stake', primary: false, x: 374, y: 318, boxW: 64, boxH: 72, pillX: 374, pillY: 256, inspectText: 'Washed moss uncovers four-tenths autumn flush pledged to sorters.' },
  { id: 'terrace_tea_row', verb: 'LOOK', title: 'First-Flush Tea Row', pill: 'LOOK · Tea Row', primary: false, x: 564, y: 288, boxW: 112, boxH: 52, pillX: 564, pillY: 242, inspectText: 'Vibrant green tea crowns glisten cleanly beneath steady rain.' },
  { id: 'terrace_baskets', verb: 'LOOK', title: 'Harvest Bamboo Hampers', pill: 'LOOK · Tea Hampers', primary: false, x: 108, y: 334, boxW: 86, boxH: 48, pillX: 108, pillY: 284, inspectText: 'Freshly plucked leaves drain cleanly through split bamboo weave.' },
  { id: 'terrace_brazier', verb: 'USE', title: 'Field Drying Pot', pill: 'USE · Field Pot', primary: false, x: 162, y: 356, boxW: 54, boxH: 44, pillX: 162, pillY: 310, inspectText: 'Small covered charcoal pot keeps sorter hands warm in squalls.' },
  { id: 'terrace_stone_wall', verb: 'LOOK', title: 'Retaining Slate Wall', pill: 'LOOK · Slate Wall', primary: false, x: 266, y: 342, boxW: 88, boxH: 52, pillX: 266, pillY: 292, inspectText: 'Dry-laid slate retains hill soil across steep monsoon slopes.' },
  { id: 'terrace_veranda_step', verb: 'LOOK', title: 'Veranda Downhill Path', pill: 'LOOK · Veranda Path', primary: false, x: 86, y: 404, boxW: 84, boxH: 58, pillX: 86, pillY: 356, inspectText: 'Flagstone steps drop smoothly down toward the drying veranda.' },
  { id: 'terrace_watchtower_trail', verb: 'LOOK', title: 'Watchtower Ridge Trail', pill: 'LOOK · Watchtower Trail', primary: false, x: 912, y: 298, boxW: 78, boxH: 94, pillX: 892, pillY: 224, inspectText: 'Ridge path climbs high toward Juro’s storm bell watchtower.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle05Beat } from '../puzzles/puzzle-05-veranda-drying.js';
import { getVillager07HanaProfile } from '../villagers/villager-07-hana.js';
