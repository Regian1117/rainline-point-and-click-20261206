export function renderScene06KilnCellar(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 61;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 472 }, ['#2b1e1a', '#1d1c22', '#13151a'], seed);
  paintMossyStoneMasonryWall(ctx, { x: 240, y: 120, w: 220, h: 210 }, state.cascade?.washProgress || 0.72, seed);
  paintWetSlateFlagstones(ctx, 354, 504, seed + 9);
  paintTeaWorkshopProps(ctx, { brazierX: 548, brazierY: 342, basketX: 84, basketY: 316, jarsX: 736, jarsY: 332 }, 0.88, t);
  paintLanternWaterReflections(ctx, [{ x: 548, y: 392, radius: 130, color: '#ff8f3a', alpha: 0.3 }], 360, seed, t);
  drawStorybookCharacterRig(ctx, 'goro', 668, 404, { facing: -1, scale: 1.02 });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 320, state.sora?.y || 424, { facing: 1, scale: 1.06 });
}

export function getScene06Hotspots() {
  return KILN_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene06Interaction(state, spot, equippedItem) {
  const goro = getVillager08GoroProfile();
  const juro = getVillager10JuroProfile();
  if (spot.id === 'kiln_limewash_wall') {
    const res = evaluatePuzzle06Beat('p06_b2_limewash_tally', equippedItem?.id || 'dry_ledger', state);
    state.dialogue = { speaker: goro.displayName, portrait: 'goro', text: goro.defaultLine };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.id === 'kiln_ash_jar' ? juro.displayName : spot.title, portrait: 'goro', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

const KILN_HOTSPOTS = [
  { id: 'kiln_limewash_wall', verb: 'LOOK', title: 'Limewashed Kiln Arch', pill: 'LOOK · Kiln Arch', primary: true, x: 350, y: 224, boxW: 164, boxH: 148, pillX: 350, pillY: 112, inspectText: 'Peeling whitewash uncovers stamped clay tallies for eight hundred guild catties.' },
  { id: 'talk_goro', verb: 'TALK', title: 'Roaster Goro', pill: 'TALK · Roaster Goro', primary: true, x: 668, y: 352, boxW: 82, boxH: 114, pillX: 668, pillY: 222, inspectText: 'Roaster Goro checks the cool draft along the west brick flue.' },
  { id: 'kiln_west_flue', verb: 'LOOK', title: 'Damp West Brick Flue', pill: 'LOOK · Brick Flue', primary: false, x: 168, y: 218, boxW: 82, boxH: 144, pillX: 168, pillY: 124, inspectText: 'Cold river condensation drips down the west chimney throat.' },
  { id: 'kiln_ash_jar', verb: 'LOOK', title: 'Sealed Cellar Ash Jar', pill: 'LOOK · Ash Jar', primary: false, x: 748, y: 334, boxW: 68, boxH: 52, pillX: 748, pillY: 282, inspectText: 'Original vermilion wax stamp sits unbroken across jar two.' },
  { id: 'kiln_charcoal_pit', verb: 'USE', title: 'Cellar Charcoal Pit', pill: 'USE · Charcoal Pit', primary: false, x: 548, y: 342, boxW: 64, boxH: 48, pillX: 548, pillY: 292, inspectText: 'Red embers still smolder beneath damp pine ash.' },
  { id: 'kiln_bellows', verb: 'USE', title: 'Cedar Air Bellows', pill: 'USE · Air Bellows', primary: false, x: 604, y: 332, boxW: 56, boxH: 46, pillX: 604, pillY: 282, inspectText: 'Leather bellows push dry draft across wet masonry.' },
  { id: 'kiln_tea_sacks', verb: 'LOOK', title: 'Dry Pine Sack Stack', pill: 'LOOK · Pine Sacks', primary: false, x: 108, y: 336, boxW: 78, boxH: 56, pillX: 108, pillY: 284, inspectText: 'Seasoned charcoal bags remain untouched by cellar runoff.' },
  { id: 'kiln_cistern_grate', verb: 'LOOK', title: 'Cistern Drain Grate', pill: 'LOOK · Drain Grate', primary: false, x: 446, y: 424, boxW: 94, boxH: 42, pillX: 446, pillY: 384, inspectText: 'Runoff drains straight down toward the deep stone cistern.' },
  { id: 'kiln_stair', verb: 'LOOK', title: 'Courtyard Stone Stair', pill: 'LOOK · Courtyard Stair', primary: false, x: 916, y: 304, boxW: 76, boxH: 112, pillX: 894, pillY: 224, inspectText: 'Granite steps rise back to the terraced courtyard.' },
];

import { paintMossyStoneMasonryWall, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { paintLanternWaterReflections } from '../art/art-lantern-reflections.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle06Beat } from '../puzzles/puzzle-06-kiln-cellar.js';
import { getVillager08GoroProfile } from '../villagers/villager-08-goro.js';
import { getVillager10JuroProfile } from '../villagers/villager-10-juro.js';
