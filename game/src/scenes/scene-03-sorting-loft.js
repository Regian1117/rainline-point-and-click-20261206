export function renderScene03SortingLoft(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 41;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 272 }, ['#23130b', '#5a3318', '#331c0e'], seed);
  paintLoftCeilingRafters(ctx);
  paintLoftStormWindow(ctx, 68, 72, 184, 154, seed, t);
  paintLoftSortingShelves(ctx, 730, 104, 224, 190);
  paintLoftTimberFloor(ctx, 292, 504, seed + 5);

  paintHangingTeaLantern(ctx, 330, 94, 0.96, t);
  paintHangingTeaLantern(ctx, 694, 94, 0.96, t);
  paintRadialLanternBloom(ctx, 512, 266, 220, '#ffac48', 0.44);
  paintCharcoalBrazierProp(ctx, 512, 294, t);
  paintWovenTeaBaskets(ctx, 84, 256);

  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 344, state.sora?.y || 312, {
    facing: 1,
    scale: 1.04,
    walkPhase: state.sora?.walkPhase || 0.1,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'matsu', 676, 312, {
    facing: -1,
    scale: 1.06,
  });

  paintPaperGrainOverlay(ctx, { x: 0, y: 32, w: 1024, h: 472 }, seed + 12, 0.045);
}

export function getScene03Hotspots() {
  return LOFT_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene03Interaction(state, spot, equippedItem) {
  const matsu = getVillager03MatsuProfile();
  if (spot.id === 'talk_matsu' || spot.id === 'guild_scroll_rack') {
    const res = evaluatePuzzle03Beat('p03_b2_third_bell_deed', 'washed_kazu_crates');
    state.dialogue = { speaker: matsu.displayName, portrait: 'matsu', text: matsu.washedLine };
    return { handled: true, mode: 'dialogue', actorId: 'matsu', result: res };
  }
  if (spot.id === 'steaming_kettle' && equippedItem?.id === 'amber_flask') {
    const res = evaluatePuzzle03Beat('p03_b4_kettle_steam', 'amber_flask');
    state.dialogue = { speaker: 'Elder Matsu', portrait: 'matsu', text: 'Warm hearth steam lifts wax residue over the old guild chop.' };
    return { handled: true, mode: 'puzzle', result: res };
  }
  state.dialogue = { speaker: spot.title, portrait: 'matsu', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

function paintLoftCeilingRafters(ctx) {
  ctx.save();
  ctx.fillStyle = '#24140a';
  ctx.fillRect(0, 32, 1024, 24);
  for (let x = 44; x < 1024; x += 136) {
    ctx.fillStyle = '#3f2412';
    ctx.fillRect(x, 32, 22, 260);
    ctx.strokeStyle = '#180d07';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 32, 22, 260);
  }
  ctx.restore();
}

function paintLoftStormWindow(ctx, x, y, w, h, seed, t) {
  ctx.save();
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#192a3d', '#243e54', '#162536'], seed);
  ctx.strokeStyle = '#9acde4';
  ctx.lineWidth = 1.6;
  const shift = (t * 140) % h;
  for (let i = 0; i < 16; i += 1) {
    const rx = x + 16 + ((i * 29) % (w - 30));
    const ry = y + ((i * 23 + shift) % (h - 22));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 6, ry + 18);
    ctx.stroke();
  }
  ctx.strokeStyle = '#2d1a0d';
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y);
  ctx.lineTo(x + w * 0.5, y + h);
  ctx.moveTo(x, y + h * 0.5);
  ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();
  ctx.restore();
}

function paintLoftSortingShelves(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#3b2211';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#1a0e07';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  for (let row = 1; row <= 3; row += 1) {
    const sy = y + row * 48;
    ctx.fillStyle = '#58341c';
    ctx.fillRect(x + 6, sy, w - 12, 8);
    paintStonewareJarsAndRope(ctx, x + 32 + row * 12, sy - 16);
  }
  ctx.restore();
}

function paintLoftTimberFloor(ctx, yTop, yBottom, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: yTop, w: 1024, h: yBottom - yTop }, ['#4f2f17', '#382111', '#24140a'], seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(20, 11, 6, 0.55)';
  ctx.lineWidth = 2;
  for (let y = yTop + 22; y < yBottom; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  ctx.restore();
}

const LOFT_HOTSPOTS = [
  { id: 'talk_matsu', verb: 'TALK', title: 'Elder Matsu', pill: 'TALK · Elder Matsu', primary: false, x: 676, y: 266, boxW: 86, boxH: 118, pillX: 676, pillY: 168, inspectText: 'Elder Matsu waits beside the warm charcoal brazier to hear your third-bell proof.' },
  { id: 'hearth_brazier', verb: 'USE', title: 'Charcoal Hearth', pill: 'USE · Charcoal Hearth', primary: false, x: 512, y: 294, boxW: 64, boxH: 48, pillX: 512, pillY: 244, inspectText: 'Glowing binchotan charcoal radiates amber warmth across the sorting loft.' },
  { id: 'rain_window', verb: 'LOOK', title: 'Monsoon Lattice Window', pill: 'LOOK · Monsoon Window', primary: false, x: 160, y: 148, boxW: 184, boxH: 154, pillX: 160, pillY: 62, inspectText: 'Slanted silver monsoon rain sheets past the cedar lattice.' },
  { id: 'tea_scale', verb: 'USE', title: 'Brass Tare Scale', pill: 'USE · Tare Scale', primary: false, x: 760, y: 256, boxW: 54, boxH: 52, pillX: 760, pillY: 204, inspectText: 'Jade counterweight matches the twelve-silver guild basket standard.' },
  { id: 'sorting_trays', verb: 'LOOK', title: 'Sorting Bamboo Trays', pill: 'LOOK · Sorting Trays', primary: false, x: 126, y: 274, boxW: 92, boxH: 52, pillX: 126, pillY: 224, inspectText: 'Crisp silver-tip leaves sorted before the storm bell.' },
  { id: 'steaming_kettle', verb: 'USE', title: 'Copper Tea Kettle', pill: 'USE · Copper Kettle', primary: false, x: 546, y: 276, boxW: 44, boxH: 40, pillX: 546, pillY: 224, inspectText: 'Kettle steam reveals hidden rice-water ink on guild parchment.' },
  { id: 'guild_scroll_rack', verb: 'LOOK', title: 'Guild Scroll Shelves', pill: 'LOOK · Scroll Shelves', primary: false, x: 842, y: 196, boxW: 188, boxH: 160, pillX: 842, pillY: 96, inspectText: 'Lacquered tea-vault jars and elder arbitration scrolls.' },
  { id: 'cedar_rafter', verb: 'LOOK', title: 'Exposed Cedar Beam', pill: 'LOOK · Cedar Beam', primary: false, x: 330, y: 94, boxW: 68, boxH: 56, pillX: 330, pillY: 56, inspectText: 'Hand-hewn cypress beams scent the loft with dry resin.' },
  { id: 'loft_stair', verb: 'LOOK', title: 'Loft Timber Stair', pill: 'LOOK · Loft Stair', primary: false, x: 924, y: 312, boxW: 72, boxH: 68, pillX: 904, pillY: 256, inspectText: 'Steep cedar stairs descending toward the roastery and bridge.' },
];

import { paintCharcoalBrazierProp, paintWovenTeaBaskets, paintStonewareJarsAndRope } from '../art/art-tea-workshop-props.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer, paintRadialLanternBloom, paintPaperGrainOverlay } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle03Beat } from '../puzzles/puzzle-03-hearth-memory.js';
import { getVillager03MatsuProfile } from '../villagers/villager-03-matsu.js';
