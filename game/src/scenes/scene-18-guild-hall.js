export function renderScene18GuildHall(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 181;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 324 }, ['#1e242c', '#2b333d', '#151920'], seed);
  paintMossyStoneMasonryWall(ctx, { x: 356, y: 128, w: 224, h: 212 }, 0.94, seed);
  paintWetSlateFlagstones(ctx, 344, 504, seed + 5);
  paintHangingTeaLantern(ctx, 214, 118, 0.9, t);
  paintHangingTeaLantern(ctx, 792, 118, 0.9, t);
  paintEmeraldStoneGlowPool(ctx, 468, 368, 0.92, t);
  drawStorybookCharacterRig(ctx, 'mei', 694, 404, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'matsu', 196, 402, { facing: 1, scale: 1.02 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 342, state.sora?.y || 428, { facing: 1, scale: 1.06 });
}

export function getScene18Hotspots() {
  return GUILDHALL_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene18Interaction(state, spot, equippedItem) {
  const mei = getVillager09MeiProfile();
  const matsu = getVillager03MatsuProfile();
  if (spot.id === 'guildhall_plinth') {
    const res = evaluatePuzzle12Beat('p12_b1_guild_roll', equippedItem?.id || 'ledger_slab', state);
    state.dialogue = { speaker: mei.displayName, portrait: 'mei', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'talk_matsu_hall' ? matsu.displayName : mei.displayName, portrait: 'mei', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const GUILDHALL_HOTSPOTS = [
  { id: 'guildhall_plinth', verb: 'USE', title: 'Founder Covenant Plinth', pill: 'USE · Covenant Plinth', primary: true, x: 468, y: 234, boxW: 196, boxH: 176, pillX: 468, pillY: 108, inspectText: 'All six rewritten emerald clauses align character-for-character with the debt slab.' },
  { id: 'talk_mei_hall', verb: 'TALK', title: 'Archivist Mei', pill: 'TALK · Archivist Mei', primary: true, x: 694, y: 356, boxW: 82, boxH: 112, pillX: 694, pillY: 222, inspectText: 'Mei stamps her archive chop beneath Clerk Rin and Elder Matsu.' },
  { id: 'talk_matsu_hall', verb: 'TALK', title: 'Elder Matsu', pill: 'TALK · Elder Matsu', primary: false, x: 196, y: 352, boxW: 82, boxH: 112, pillX: 196, pillY: 222, inspectText: 'Elder Matsu prepares to convene the dawn harbor hearing.' },
  { id: 'guildhall_affidavit_desk', verb: 'USE', title: 'Three-Chop Docket Desk', pill: 'USE · Docket Desk', primary: false, x: 598, y: 336, boxW: 78, boxH: 58, pillX: 598, pillY: 284, inspectText: 'Rin, Matsu, and Mei bind the witnessed affidavit under vermilion wax.' },
  { id: 'guildhall_seal_press', verb: 'LOOK', title: 'Brass Guild Seal Press', pill: 'LOOK · Seal Press', primary: false, x: 312, y: 326, boxW: 58, boxH: 56, pillX: 312, pillY: 274, inspectText: 'Heavy bronze press stamps official tea-mill harbor decrees.' },
  { id: 'guildhall_banner_west', verb: 'LOOK', title: 'Tea-Valley Banner', pill: 'LOOK · Valley Banner', primary: false, x: 112, y: 204, boxW: 64, boxH: 122, pillX: 112, pillY: 128, inspectText: 'Embroidered ochre crane honors valley river stewards.' },
  { id: 'guildhall_lantern_east', verb: 'LOOK', title: 'East Archive Lantern', pill: 'LOOK · Archive Lantern', primary: false, x: 792, y: 118, boxW: 46, boxH: 52, pillX: 792, pillY: 74, inspectText: 'Warm lantern light illuminates chiselled mason triangle marks.' },
  { id: 'guildhall_roastery_door', verb: 'LOOK', title: 'Roastery Arcade Door', pill: 'LOOK · Roastery Door', primary: false, x: 86, y: 348, boxW: 76, boxH: 98, pillX: 86, pillY: 274, inspectText: 'Covered walkway leads back to Roaster Goro’s hearth.' },
  { id: 'guildhall_wharf_arch', verb: 'LOOK', title: 'Dawn Wharf Harbor Arch', pill: 'LOOK · Dawn Wharf', primary: false, x: 918, y: 318, boxW: 78, boxH: 108, pillX: 896, pillY: 238, inspectText: 'Wide harbor steps open directly onto Dawn River Wharf.' },
];

import { paintMossyStoneMasonryWall, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintEmeraldStoneGlowPool } from '../art/art-lantern-reflections.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle12Beat } from '../puzzles/puzzle-12-wharf-reckoning.js';
import { getVillager09MeiProfile } from '../villagers/villager-09-mei.js';
import { getVillager03MatsuProfile } from '../villagers/villager-03-matsu.js';
