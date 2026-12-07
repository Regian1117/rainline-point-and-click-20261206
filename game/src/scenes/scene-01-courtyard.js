export function renderScene01Courtyard(ctx, state, t = 0) {
  const cascade = state.cascade || {};
  const wall = state.hotspots?.find((spot) => spot.id === 'look_wall');
  if (wall && cascade.chalkWashed) wall.pill = WASHED_WALL_PILL;
  const washRatio = Number.isFinite(cascade.washProgress) ? cascade.washProgress : 0.84;
  const physics = computeBambooChutePhysics(cascade, t);

  paintMountainMistBackdrop(ctx, {}, state.seed || 1, t);
  paintWetSlateFlagstones(ctx, 388, 516, (state.seed || 1) + 20, 456);
  paintCedarEavesArchitecture(ctx, { pivotX: 552, crestX: 401, edgeX: 448, edgeY: 206, seed: 5 }, 0.94, t);
  paintMossyStoneMasonryWall(ctx, { x: 478, y: 224, w: 228, h: 176 }, washRatio, 11);
  paintEmeraldStoneGlowPool(ctx, 612, 412, washRatio, t);

  paintKazuMarketStall(ctx, cascade.kazuRetreated, t);
  paintRinLedgerTable(ctx, 174, 386);
  paintTeaWorkshopProps(ctx, { brazierX: 268, brazierY: 368, basketX: 24, basketY: 344, jarsX: 412, jarsY: 362, chuteX: 486, chuteY: 196, physics }, 0.92, t);

  paintLanternWaterReflections(ctx, [
    { x: 186, y: 418, radius: 138, color: '#ffc25a', alpha: 0.36 },
    { x: 748, y: 442, radius: 118, color: '#9ee6f6', alpha: 0.24 },
  ], 396, 17, t);
  paintShimmeringEavesDripHighlights(ctx, 444, 548, 206, 36, t);
  paintSurfacePuddleRipples(ctx, state.ripples || []);

  drawStorybookCharacterRig(ctx, 'rin', 136, 434, { facing: 1, scale: 1.04 });
  drawStorybookCharacterRig(ctx, 'kazu', cascade.kazuRetreated ? 906 : 874, 412, {
    facing: -1,
    scale: 1.04,
    glaring: true,
    soaked: Boolean(cascade.chalkWashed),
  });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 338, state.sora?.y || 462, {
    facing: state.sora?.facing || 1,
    scale: 1.12,
    pose: 'stride_reach',
    walkPhase: state.sora?.walkPhase || 0.35,
    isWalking: Boolean(state.sora?.isWalking),
    hookGlow: true,
  });

  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.08, pivotX: 448, streakCount: 118 }, state.seed || 1, t);
}

export function getScene01Hotspots(state) {
  return COURTYARD_HOTSPOTS.map((spot) =>
    spot.id === 'look_wall' && state?.cascade?.chalkWashed ? { ...spot, pill: WASHED_WALL_PILL } : { ...spot });
}

export function handleScene01Interaction(state, spot, equippedItem) {
  const rin = getVillager01RinProfile();
  const kazu = getVillager02KazuProfile();
  if (spot.id === 'use_chute' && equippedItem?.id === 'brass_pin') {
    const res = triggerBambooChuteCascade(state);
    evaluatePuzzle01Beat('p01_b2_chute_pivot', 'brass_pin');
    return { handled: true, mode: 'cascade', result: res };
  }
  if (spot.id === 'talk_kazu') {
    const line = state.cascade?.chalkWashed ? kazu.washedLine : kazu.defaultLine;
    state.dialogue = { speaker: kazu.displayName, portrait: 'kazu', text: line };
    return { handled: true, mode: 'dialogue', actorId: 'kazu' };
  }
  const beatCheck = evaluatePuzzle01Beat('p01_b4_emerald_debt', equippedItem?.id || 'emerald_stone_read');
  state.dialogue = {
    speaker: spot.id === 'look_wall' ? rin.displayName : spot.title,
    portrait: 'rin',
    text: spot.inspectText || beatCheck.answerLabel,
  };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

function paintRinLedgerTable(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  const shadow = ctx.createRadialGradient(32, 41, 0, 32, 41, 49);
  shadow.addColorStop(0, '#27170caa');
  shadow.addColorStop(1, '#27170c00');
  ctx.fillStyle = shadow;
  ctx.fill(new Path2D('M -20 41 a 52 11 0 1 0 104 0 a 52 11 0 1 0 -104 0'));
  ctx.strokeStyle = '#22130b';
  ctx.lineWidth = 1.7;
  ctx.fillStyle = '#764924';
  for (const leg of [0, 62]) {
    ctx.save();
    ctx.translate(leg, 0);
    const carvedLeg = new Path2D('M 0 4 L 12 6 Q 6 23 7 42 L 1 44 Q 4 25 0 4 Z');
    ctx.fill(carvedLeg);
    ctx.stroke(carvedLeg);
    ctx.restore();
  }
  const cedar = ctx.createLinearGradient(0, -14, 0, 13);
  cedar.addColorStop(0, '#cc9860');
  cedar.addColorStop(0.63, '#9a6035');
  cedar.addColorStop(0.65, '#57351f');
  cedar.addColorStop(1, '#7b4b2b');
  ctx.fillStyle = cedar;
  const tabletop = new Path2D('M 8 -13 Q 49 -16 86 -11 L 76 9 Q 32 14 -9 9 L -9 3 Z');
  ctx.fill(tabletop);
  ctx.stroke(tabletop);

  ctx.fillStyle = '#f7e7bf';
  const pages = new Path2D('M 4 -2 Q 14 -8 25 -1 Q 37 -6 49 -1 L 55 -14 Q 43 -21 30 -15 Q 22 -22 12 -17 Z');
  ctx.fill(pages);
  ctx.stroke(pages);
  ctx.strokeStyle = '#806451';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(30, -15);
  ctx.quadraticCurveTo(30, -7, 25, -1);
  for (const page of [12, 33]) {
    for (let row = 0; row < 3; row += 1) {
      const py = -13 + row * 3;
      ctx.moveTo(page - row, py);
      ctx.quadraticCurveTo(page + 4, py - 2, page + 10 - row, py + 1);
    }
  }
  ctx.stroke();
  ctx.fillStyle = '#5e7673';
  ctx.fill(new Path2D('M 52 0 a 9 4 0 1 0 18 0 a 9 4 0 1 0 -18 0'));
  ctx.fillStyle = '#22282b';
  ctx.fill(new Path2D('M 55 -1 a 6 2 0 1 0 12 0 a 6 2 0 1 0 -12 0'));
  ctx.strokeStyle = '#ccaa65';
  ctx.lineWidth = 2.5;
  ctx.stroke(new Path2D('M 49 5 L 62 -2'));
  const flame = ctx.createRadialGradient(74, -21, 2, 74, -21, 24);
  flame.addColorStop(0, '#ffdb8199');
  flame.addColorStop(1, '#ffae4300');
  ctx.fillStyle = flame;
  ctx.fillRect(50, -45, 48, 48);
  ctx.fillStyle = '#d49649';
  const lamp = new Path2D('M 66 -10 a 8 4 0 1 0 16 0 a 8 4 0 1 0 -16 0');
  ctx.fill(lamp);
  ctx.stroke(lamp);
  ctx.fillStyle = '#fff0a1';
  ctx.fill(new Path2D('M 74 -12 Q 67 -15 76 -25 Q 80 -14 74 -12 Z'));
  ctx.restore();
}

function paintKazuMarketStall(ctx, retreated = false, t = 0) {
  ctx.save();
  ctx.lineCap = 'round';
  for (const [post, side] of [[728, 1], [932, -1]]) {
    ctx.beginPath();
    ctx.moveTo(post, 252);
    ctx.quadraticCurveTo(post + 6 * side, 326, post - 2 * side, 397);
    ctx.moveTo(post + 3 * side, 294);
    ctx.quadraticCurveTo(post + 14 * side, 275, post + 33 * side, 259);
    ctx.strokeStyle = '#332019';
    ctx.lineWidth = 15;
    ctx.stroke();
    ctx.strokeStyle = '#986943';
    ctx.lineWidth = 8;
    ctx.stroke();
  }
  const canvas = ctx.createLinearGradient(0, 232, 0, 279);
  canvas.addColorStop(0, '#e3a69244');
  canvas.addColorStop(0.64, '#e5bb8200');
  canvas.addColorStop(1, '#311d2e88');
  for (let i = 0; i < 8; i += 1) {
    const x = 710 + i * 30;
    const hem = 268 + Math.sin(i * Math.PI / 8) * 3;
    ctx.beginPath();
    ctx.moveTo(x, 234);
    ctx.lineTo(x + 30, 234);
    ctx.quadraticCurveTo(x + 33, 252, x + 22, hem);
    ctx.quadraticCurveTo(x + 7, hem + 17, x - 8, hem);
    ctx.quadraticCurveTo(x + 3, 252, x, 234);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#a64240' : '#efdaa9';
    ctx.fill();
    ctx.fillStyle = canvas;
    ctx.fill();
    ctx.strokeStyle = '#4b2d2b';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#c6eef0';
    ctx.beginPath();
    ctx.ellipse(x + 7, hem + 11 + (i % 3), 1.4, 3.1, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const [x, y, w, h] of [[731, 344, 51, 43], [787, 338, 54, 49], [751, 309, 49, 35]]) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#aa7846', '#875730', '#654025'], x);
    ctx.restore();
    ctx.strokeStyle = '#4b3025';
    ctx.strokeRect(x, y, w, h);
    const side = new Path2D(`M ${x} ${y} l 10 -9 ${w + 1} 1 -1 ${h - 2} -10 10 v ${-h} Z`);
    ctx.fillStyle = '#664633';
    ctx.fill(side);
    ctx.stroke(side);
    ctx.fillStyle = '#b3d6cf99';
    ctx.fill(new Path2D(`M ${x + 3} ${y - 1} l 8 -7 ${w - 2} 1 -10 7 Z`));
    for (let row = 5; row < h; row += 5) {
      ctx.beginPath();
      for (let slat = 3 + row % 2 * 4; slat < w - 6; slat += 8) {
        ctx.moveTo(x + slat, y + row);
        ctx.quadraticCurveTo(x + slat + 3, y + row - 2, x + slat + 6, y + row);
      }
      ctx.stroke();
    }
    for (const strap of [9, w - 9]) {
      ctx.fillStyle = '#c3a16a';
      ctx.fillRect(x + strap, y + 1, 3, h - 2);
    }
    ctx.fillStyle = '#9f3f34';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h * 0.58, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f3af79';
    ctx.strokeRect(x + w / 2 - 1.5, y + h * 0.58 - 1.5, 3, 3);
  }
  const sway = Math.sin(t * 2.1) * 4;
  ctx.fillStyle = retreated ? '#354a74' : '#28385f';
  ctx.strokeStyle = '#8798b4';
  ctx.beginPath();
  ctx.moveTo(850, 279);
  ctx.quadraticCurveTo(866, 284, 882, 279);
  ctx.quadraticCurveTo(879 + sway, 296, 887 + sway, 309);
  ctx.lineTo(868 + sway, 305);
  ctx.lineTo(853 + sway, 315);
  ctx.quadraticCurveTo(849 + sway, 296, 850, 279);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

const WASHED_WALL_PILL = 'LOOK · Washed Boundary Stone';
const COURTYARD_HOTSPOTS = [
  { id: 'use_chute', verb: 'USE', title: 'Bamboo Chute', pill: 'USE · Bamboo Chute with Brass Pin', primary: true, x: 486, y: 196, boxW: 132, boxH: 68, pillX: 526, pillY: 74, inspectText: 'A pivoted bamboo gutter spout above Kazu’s stall; a brass pin locks its river notch.' },
  { id: 'look_wall', verb: 'LOOK', title: 'Washed Boundary Stone', pill: 'LOOK · Chalk-Washed Wall', primary: true, x: 612, y: 312, boxW: 188, boxH: 176, pillX: 592, pillY: 454, inspectText: 'Dry white chalk washes down to reveal twelve silver carved beneath the mossy stone.' },
  { id: 'talk_kazu', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 890, y: 348, boxW: 86, boxH: 112, pillX: 874, pillY: 196, inspectText: 'Broker Kazu glares beside his soaked tea crates beneath the dripping striped awning.' },
  { id: 'vault_door', verb: 'LOOK', title: 'Tea Vault Shelves', pill: 'LOOK · Tea Vault Door', primary: false, x: 64, y: 304, boxW: 92, boxH: 176, pillX: 64, pillY: 180, inspectText: 'Warm lantern glow illuminates Clerk Rin’s inner tea shelves and sealed jars.' },
  { id: 'tea_baskets', verb: 'LOOK', title: 'Woven Tea Baskets', pill: 'LOOK · Tea Baskets', primary: false, x: 68, y: 364, boxW: 84, boxH: 48, pillX: 68, pillY: 320, inspectText: 'First-flush silver needle baskets sealed safely inside dry cedar shadow.' },
  { id: 'charcoal_brazier', verb: 'USE', title: 'Charcoal Brazier', pill: 'USE · Charcoal Brazier', primary: false, x: 268, y: 368, boxW: 52, boxH: 44, pillX: 268, pillY: 320, inspectText: 'Warm cedar embers keep ink and oil supple despite rising monsoon mist.' },
  { id: 'stoneware_jars', verb: 'LOOK', title: 'Stoneware Oil Jars', pill: 'LOOK · Stoneware Jars', primary: false, x: 424, y: 362, boxW: 64, boxH: 42, pillX: 424, pillY: 320, inspectText: 'Glazed jars and coiled hemp rope rest right beside the threshold stone.' },
  { id: 'drain_grate', verb: 'LOOK', title: 'Courtyard Stone Drain', pill: 'LOOK · Stone Drain', primary: false, x: 738, y: 446, boxW: 140, boxH: 48, pillX: 738, pillY: 400, inspectText: 'Storm runoff carries dissolved white chalk straight down toward the bridge.' },
  { id: 'eaves_lantern', verb: 'LOOK', title: 'Paper Tea Lantern', pill: 'LOOK · Tea Lantern', primary: false, x: 384, y: 224, boxW: 44, boxH: 52, pillX: 384, pillY: 176, inspectText: 'Crimson-and-gold paper lantern casting amber warmth across dry floorboards.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintCedarEavesArchitecture } from '../art/art-cedar-eaves.js';
import { paintMonsoonRainAtmosphere, paintSurfacePuddleRipples } from '../art/art-monsoon-rain.js';
import { paintMossyStoneMasonryWall, paintWetSlateFlagstones } from '../art/art-stone-masonry.js';
import { paintTeaWorkshopProps } from '../art/art-tea-workshop-props.js';
import { paintLanternWaterReflections, paintEmeraldStoneGlowPool, paintShimmeringEavesDripHighlights } from '../art/art-lantern-reflections.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { triggerBambooChuteCascade, computeBambooChutePhysics } from '../core/bamboo-chute-cascade.js';
import { evaluatePuzzle01Beat } from '../puzzles/puzzle-01-eaves-proverb.js';
import { getVillager01RinProfile } from '../villagers/villager-01-rin.js';
import { getVillager02KazuProfile } from '../villagers/villager-02-kazu.js';
