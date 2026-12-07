export function renderScene16WatchTower(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 161;
  paintMountainMistBackdrop(ctx, { skyStops: ['#182436', '#273a4f', '#526f86'] }, seed, t);
  paintCedarEavesArchitecture(ctx, { pivotX: 492, edgeX: 312, edgeY: 162, seed }, 0.94, t);
  paintLanternWaterReflections(ctx, [{ x: 214, y: 382, radius: 142, color: '#ffc254', alpha: 0.34 }], 356, seed, t);
  drawStorybookCharacterRig(ctx, 'juro', 694, 404, { facing: -1, scale: 1.0 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 298, state.sora?.y || 422, { facing: 1, scale: 1.06 });
  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.48, pivotX: 280, streakCount: 104 }, seed, t);
}

export function getScene16Hotspots() {
  return WATCHTOWER_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene16Interaction(state, spot, equippedItem) {
  const juro = getVillager10JuroProfile();
  if (spot.id === 'watchtower_beacon') {
    const res = evaluatePuzzle11Beat('p11_b2_signal_flag', equippedItem?.id || 'amber_flask', state);
    state.dialogue = { speaker: juro.displayName, portrait: 'juro', text: res.clueText };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: juro.displayName, portrait: 'juro', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const WATCHTOWER_HOTSPOTS = [
  { id: 'watchtower_beacon', verb: 'USE', title: 'Ochre Signal Lantern', pill: 'USE · Signal Lantern', primary: true, x: 214, y: 166, boxW: 54, boxH: 58, pillX: 214, pillY: 110, inspectText: 'Camellia oil brightens the storm beacon so Dawn Wharf clerks hold the ledger board.' },
  { id: 'watchtower_bell_cord', verb: 'LOOK', title: 'Five-Knot Bell Cord', pill: 'LOOK · Bell Cord', primary: true, x: 492, y: 224, boxW: 68, boxH: 112, pillX: 492, pillY: 146, inspectText: 'Five hemp knots time the monsoon flood crest exactly to fifth bell.' },
  { id: 'talk_juro_tower', verb: 'TALK', title: 'Bell-Watch Juro', pill: 'TALK · Bell-Watch Juro', primary: false, x: 694, y: 356, boxW: 82, boxH: 112, pillX: 694, pillY: 222, inspectText: 'Juro scans river lanterns from the valley’s highest cedar rail.' },
  { id: 'watchtower_bronze_bell', verb: 'USE', title: 'Watchtower Flood Bell', pill: 'USE · Flood Bell', primary: false, x: 492, y: 114, boxW: 72, boxH: 68, pillX: 492, pillY: 64, inspectText: 'Cast bronze monsoon bell rings across all eighteen valley roofs.' },
  { id: 'watchtower_weathervane', verb: 'LOOK', title: 'Brass Wind Vane', pill: 'LOOK · Wind Vane', primary: false, x: 356, y: 108, boxW: 54, boxH: 52, pillX: 356, pillY: 64, inspectText: 'Squall gusts drive rain cleanly southeast toward the river mouth.' },
  { id: 'watchtower_valley_rail', verb: 'LOOK', title: 'Valley Lookout Rail', pill: 'LOOK · Valley Lookout', primary: false, x: 786, y: 288, boxW: 112, boxH: 64, pillX: 786, pillY: 236, inspectText: 'Warm lantern roofs glow amber against the silver monsoon river.' },
  { id: 'watchtower_oil_cask', verb: 'LOOK', title: 'Beacon Oil Cask', pill: 'LOOK · Oil Cask', primary: false, x: 118, y: 334, boxW: 68, boxH: 52, pillX: 118, pillY: 284, inspectText: 'Spare pressed tea-seed oil stored under cedar rafters.' },
  { id: 'watchtower_terrace_path', verb: 'LOOK', title: 'Terrace Ridge Path', pill: 'LOOK · Terrace Path', primary: false, x: 88, y: 404, boxW: 82, boxH: 54, pillX: 88, pillY: 356, inspectText: 'Slate steps drop down toward Hana’s tea terrace.' },
  { id: 'watchtower_canal_stair', verb: 'LOOK', title: 'Canal Lock Stair', pill: 'LOOK · Canal Stair', primary: false, x: 912, y: 322, boxW: 76, boxH: 88, pillX: 892, pillY: 248, inspectText: 'Steep masonry stair leads straight down to Kenji’s canal lock.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle11Beat } from '../puzzles/puzzle-11-canal-watch.js';
import { getVillager10JuroProfile } from '../villagers/villager-10-juro.js';
