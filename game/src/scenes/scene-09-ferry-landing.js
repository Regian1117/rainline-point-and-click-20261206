export function renderScene09FerryLanding(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 91;
  paintMountainMistBackdrop(ctx, { skyStops: ['#1c2e3b', '#2f4d5e', '#6d8a96'] }, seed, t);
  paintWaterwheelRiverGorge(ctx, { riverTop: 332, riverH: 172, wheelX: 846, wheelY: 368, wheelR: 54, seed }, 0.45, t);
  drawStorybookCharacterRig(ctx, 'saki', 688, 396, { facing: -1, scale: 1.02 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 266, state.sora?.y || 412, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.22, pivotX: 160, streakCount: 92 }, seed, t);
}

export function getScene09Hotspots() {
  return FERRY_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene09Interaction(state, spot, equippedItem) {
  const saki = getVillager05SakiProfile();
  if (spot.id === 'ferry_hull_mark') {
    const res = evaluatePuzzle08Beat('p08_b4_ferry_draught', equippedItem?.id || 'river_charter', state);
    state.dialogue = { speaker: saki.displayName, portrait: 'saki', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: saki.displayName, portrait: 'saki', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const FERRY_HOTSPOTS = [
  { id: 'ferry_hull_mark', verb: 'LOOK', title: 'Ferry Hull Waterline', pill: 'LOOK · Hull Waterline', primary: true, x: 468, y: 362, boxW: 124, boxH: 58, pillX: 468, pillY: 284, inspectText: 'Painted cedar waterline rode three inches high—far too light for twenty chests.' },
  { id: 'talk_saki', verb: 'TALK', title: 'Ferrywoman Saki', pill: 'TALK · Ferrywoman Saki', primary: true, x: 688, y: 348, boxW: 82, boxH: 112, pillX: 688, pillY: 214, inspectText: 'Saki holds her notched alder tally stick documenting eight dawn crates.' },
  { id: 'ferry_alder_stick', verb: 'USE', title: 'Notched Alder Tally', pill: 'USE · Alder Tally', primary: false, x: 632, y: 372, boxW: 54, boxH: 48, pillX: 632, pillY: 324, inspectText: 'Eight crisp knife cuts along alder wood resist rain mist.' },
  { id: 'ferry_mooring_post', verb: 'LOOK', title: 'Cedar Mooring Post', pill: 'LOOK · Mooring Post', primary: false, x: 212, y: 366, boxW: 54, boxH: 78, pillX: 212, pillY: 304, inspectText: 'Rain washed white chalk smudges off the pier bollard.' },
  { id: 'ferry_hemp_line', verb: 'LOOK', title: 'Coiled Hemp Towline', pill: 'LOOK · Towline', primary: false, x: 326, y: 404, boxW: 68, boxH: 44, pillX: 326, pillY: 360, inspectText: 'Green-dyed hemp cord matches strands recovered in Lantern Alley.' },
  { id: 'ferry_toll_box', verb: 'LOOK', title: 'Ferry Silver Box', pill: 'LOOK · Toll Box', primary: false, x: 758, y: 392, boxW: 62, boxH: 48, pillX: 758, pillY: 342, inspectText: 'Collected dawn fare covers eight chests, never twenty.' },
  { id: 'ferry_pier_lantern', verb: 'LOOK', title: 'Landing Storm Lamp', pill: 'LOOK · Landing Lamp', primary: false, x: 164, y: 288, boxW: 48, boxH: 54, pillX: 164, pillY: 238, inspectText: 'Oil beacon guides early river punts through harbor fog.' },
  { id: 'ferry_alley_steps', verb: 'LOOK', title: 'Lantern Alley Steps', pill: 'LOOK · Alley Steps', primary: false, x: 894, y: 298, boxW: 78, boxH: 88, pillX: 874, pillY: 228, inspectText: 'Wet slate stairs wind north toward Lantern Alley.' },
  { id: 'ferry_wharf_channel', verb: 'LOOK', title: 'Downstream Wharf Reach', pill: 'LOOK · Dawn Wharf', primary: false, x: 84, y: 324, boxW: 86, boxH: 68, pillX: 84, pillY: 268, inspectText: 'River current runs directly toward Dawn River Wharf.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintWaterwheelRiverGorge } from '../art/art-waterwheel-river.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle08Beat } from '../puzzles/puzzle-08-broker-office.js';
import { getVillager05SakiProfile } from '../villagers/villager-05-saki.js';
