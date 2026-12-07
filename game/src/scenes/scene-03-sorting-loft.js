export function renderScene03SortingLoft(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 41;
  // Bright cozy candlelit golden-lantern tea-sorting loft
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 274 }, ['#8f5a2b', '#c68a44', '#70411c'], seed);
  paintGlowingShojiScreens(ctx, 326, 72, 372, 186);
  paintLoftCeilingRafters(ctx);
  paintLoftStormWindow(ctx, 42, 68, 178, 150, seed, t);
  paintLoftSortingShelves(ctx, 796, 86, 198, 198);
  paintLoftTimberFloor(ctx, 294, 516, seed + 5);

  paintHangingTeaLantern(ctx, 276, 98, 1.0, t);
  paintHangingTeaLantern(ctx, 748, 98, 1.0, t + 1.1);
  paintRadialLanternBloom(ctx, 512, 238, 280, '#ffc868', 0.56);
  paintCharcoalBrazierProp(ctx, 512, 302, t);
  paintSteamingCopperKettle(ctx, 536, 278, t);
  paintWovenTeaBaskets(ctx, 56, 266);

  // Close-up two-shot: Sora facing Elder Matsu across the warm loft
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 266, state.sora?.y || 346, {
    facing: 1,
    scale: 1.34,
    pose: 'closeup_converse',
    walkPhase: state.sora?.walkPhase || 0.1,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'matsu', 758, 346, {
    facing: -1,
    scale: 1.34,
  });

  paintPaperGrainOverlay(ctx, { x: 0, y: 32, w: 1024, h: 484 }, seed + 12, 0.04);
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

function paintGlowingShojiScreens(ctx, x, y, w, h) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, '#ffe8ae');
  grad.addColorStop(1, '#eaa64c');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#4a2b14';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 2;
  for (let gx = x + 62; gx < x + w; gx += 62) {
    ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
  }
  for (let gy = y + 46; gy < y + h; gy += 46) {
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
  }
  ctx.restore();
}

function paintSteamingCopperKettle(ctx, x, y, t) {
  ctx.save();
  ctx.fillStyle = '#b96532';
  ctx.strokeStyle = '#28150b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, 16, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 245, 224, 0.65)';
  ctx.beginPath();
  ctx.moveTo(x + 14, y - 6);
  ctx.quadraticCurveTo(x + 22 + Math.sin(t * 3) * 3, y - 20, x + 16, y - 34);
  ctx.stroke();
  ctx.restore();
}

function paintLoftCeilingRafters(ctx) {
  ctx.save();
  ctx.fillStyle = '#4c2c16';
  ctx.fillRect(0, 32, 1024, 22);
  for (let x = 24; x < 1024; x += 216) {
    ctx.fillStyle = '#623a1e';
    ctx.fillRect(x, 32, 20, 262);
    ctx.strokeStyle = '#26150a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, 32, 20, 262);
  }
  ctx.restore();
}

function paintLoftStormWindow(ctx, x, y, w, h, seed, t) {
  ctx.save();
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#38586e', '#557b8e', '#324e61'], seed);
  ctx.strokeStyle = '#b4e4f5';
  ctx.lineWidth = 1.6;
  const shift = (t * 140) % h;
  for (let i = 0; i < 16; i += 1) {
    const rx = x + 16 + ((i * 29) % (w - 30));
    const ry = y + ((i * 23 + shift) % (h - 22));
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 18); ctx.stroke();
  }
  ctx.strokeStyle = '#442613';
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.5, y + h);
  ctx.moveTo(x, y + h * 0.5); ctx.lineTo(x + w, y + h * 0.5);
  ctx.stroke();
  ctx.restore();
}

function paintLoftSortingShelves(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#62391d';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#29160a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  for (let row = 1; row <= 3; row += 1) {
    const sy = y + row * 48;
    ctx.fillStyle = '#86522d';
    ctx.fillRect(x + 6, sy, w - 12, 8);
    paintStonewareJarsAndRope(ctx, x + 28 + row * 10, sy - 16);
  }
  ctx.restore();
}

function paintLoftTimberFloor(ctx, yTop, yBottom, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: yTop, w: 1024, h: yBottom - yTop }, ['#85542c', '#6a4120', '#4f2f16'], seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(34, 18, 8, 0.52)';
  ctx.lineWidth = 2;
  for (let y = yTop + 22; y < yBottom; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }
  ctx.restore();
}

const LOFT_HOTSPOTS = [
  { id: 'talk_matsu', verb: 'TALK', title: 'Elder Matsu', pill: 'TALK · Elder Matsu', primary: false, x: 758, y: 276, boxW: 96, boxH: 136, pillX: 758, pillY: 166, inspectText: 'Elder Matsu waits beside the warm charcoal brazier to hear your third-bell proof.' },
  { id: 'hearth_brazier', verb: 'USE', title: 'Charcoal Hearth', pill: 'USE · Charcoal Hearth', primary: false, x: 512, y: 302, boxW: 64, boxH: 48, pillX: 512, pillY: 252, inspectText: 'Glowing binchotan charcoal radiates amber warmth across the sorting loft.' },
  { id: 'rain_window', verb: 'LOOK', title: 'Monsoon Lattice Window', pill: 'LOOK · Monsoon Window', primary: false, x: 131, y: 143, boxW: 178, boxH: 150, pillX: 131, pillY: 62, inspectText: 'Slanted silver monsoon rain sheets past the cedar lattice.' },
  { id: 'tea_scale', verb: 'USE', title: 'Brass Tare Scale', pill: 'USE · Tare Scale', primary: false, x: 820, y: 256, boxW: 54, boxH: 52, pillX: 820, pillY: 204, inspectText: 'Jade counterweight matches the twelve-silver guild basket standard.' },
  { id: 'sorting_trays', verb: 'LOOK', title: 'Sorting Bamboo Trays', pill: 'LOOK · Sorting Trays', primary: false, x: 100, y: 278, boxW: 92, boxH: 52, pillX: 100, pillY: 228, inspectText: 'Crisp silver-tip leaves sorted before the storm bell.' },
  { id: 'steaming_kettle', verb: 'USE', title: 'Copper Tea Kettle', pill: 'USE · Copper Kettle', primary: false, x: 536, y: 278, boxW: 44, boxH: 40, pillX: 536, pillY: 224, inspectText: 'Kettle steam reveals hidden rice-water ink on guild parchment.' },
  { id: 'guild_scroll_rack', verb: 'LOOK', title: 'Guild Scroll Shelves', pill: 'LOOK · Scroll Shelves', primary: false, x: 895, y: 185, boxW: 198, boxH: 180, pillX: 895, pillY: 96, inspectText: 'Lacquered tea-vault jars and elder arbitration scrolls.' },
  { id: 'cedar_rafter', verb: 'LOOK', title: 'Exposed Cedar Beam', pill: 'LOOK · Cedar Beam', primary: false, x: 276, y: 98, boxW: 68, boxH: 56, pillX: 276, pillY: 56, inspectText: 'Hand-hewn cypress beams scent the loft with dry resin.' },
  { id: 'loft_stair', verb: 'LOOK', title: 'Loft Timber Stair', pill: 'LOOK · Loft Stair', primary: false, x: 924, y: 312, boxW: 72, boxH: 68, pillX: 904, pillY: 256, inspectText: 'Steep cedar stairs descending toward the roastery and bridge.' },
];

import { paintCharcoalBrazierProp, paintWovenTeaBaskets, paintStonewareJarsAndRope } from '../art/art-tea-workshop-props.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer, paintRadialLanternBloom, paintPaperGrainOverlay } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle03Beat } from '../puzzles/puzzle-03-hearth-memory.js';
import { getVillager03MatsuProfile } from '../villagers/villager-03-matsu.js';