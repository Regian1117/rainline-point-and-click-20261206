export function renderScene01Courtyard(ctx, state, t = 0) {
  const cascade = state.cascade || {};
  const washRatio = Number.isFinite(cascade.washProgress) ? cascade.washProgress : 0.84;
  const physics = computeBambooChutePhysics(cascade, t);

  paintMountainMistBackdrop(ctx, {}, state.seed || 1, t);
  paintWetSlateFlagstones(ctx, 388, 516, (state.seed || 1) + 20, 456);
  paintCedarEavesArchitecture(ctx, { pivotX: 552, edgeX: 448, edgeY: 206, seed: 5 }, 0.94, t);
  paintMossyStoneMasonryWall(ctx, { x: 478, y: 224, w: 228, h: 176 }, washRatio, 11);
  paintEmeraldStoneGlowPool(ctx, 612, 412, washRatio, t);

  paintKazuMarketStall(ctx, cascade.kazuRetreated, t);
  paintRinLedgerTable(ctx, 174, 386);
  paintTeaWorkshopProps(ctx, { brazierX: 268, brazierY: 368, basketX: 24, basketY: 344, jarsX: 412, jarsY: 362, chuteX: 486, chuteY: 196, physics }, 0.92, t);

  paintLanternWaterReflections(
    ctx,
    [
      { x: 186, y: 418, radius: 138, color: '#ffc25a', alpha: 0.36 },
      { x: 748, y: 442, radius: 118, color: '#9ee6f6', alpha: 0.24 },
    ],
    396,
    17,
    t
  );
  paintShimmeringEavesDripHighlights(ctx, 444, 548, 206, 36, t);
  paintSurfacePuddleRipples(ctx, state.ripples || []);

  // Clerk Rin physically on the dry left side beside her ledger table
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
  paintHeroStoryDeductionBadge(ctx, 632, 448, 376, 58);
}

export function getScene01Hotspots(state) {
  const washed = Boolean(state?.cascade?.chalkWashed);
  return COURTYARD_HOTSPOTS.map((spot) => {
    if (spot.id === 'look_wall' && washed) {
      return { ...spot, pill: 'LOOK · Washed Boundary Stone' };
    }
    return { ...spot };
  });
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
  ctx.fillStyle = '#6b4222';
  ctx.strokeStyle = '#22130b';
  ctx.lineWidth = 2.2;
  ctx.fillRect(x, y, 72, 12);
  ctx.strokeRect(x, y, 72, 12);
  ctx.fillRect(x + 6, y + 12, 10, 34);
  ctx.strokeRect(x + 6, y + 12, 10, 34);
  ctx.fillRect(x + 56, y + 12, 10, 34);
  ctx.strokeRect(x + 56, y + 12, 10, 34);

  // Open cream ledger book & inkstone
  ctx.fillStyle = '#f6ecd2';
  ctx.fillRect(x + 10, y - 8, 34, 8);
  ctx.strokeRect(x + 10, y - 8, 34, 8);
  ctx.fillStyle = '#262b30';
  ctx.fillRect(x + 48, y - 6, 14, 6);
  ctx.restore();
}

function paintKazuMarketStall(ctx, retreated = false, t = 0) {
  ctx.save();
  paintWatercolorWashLayer(ctx, { x: 714, y: 238, w: 234, h: 162 }, ['#5b4134', '#423331', '#2c2930'], 19);
  ctx.fillStyle = '#684229';
  ctx.fillRect(722, 254, 14, 146);
  ctx.fillRect(924, 254, 14, 146);

  const stripes = 6;
  const sw = 240 / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#a84230' : '#e6cb99';
    ctx.beginPath();
    ctx.moveTo(710 + i * sw, 234);
    ctx.lineTo(710 + (i + 1) * sw, 234);
    ctx.lineTo(702 + (i + 1) * sw, 270);
    ctx.lineTo(702 + i * sw, 270);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#221610';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(708, 234, 240, 36);

  const crates = [
    { x: 726, y: 342, w: 54, h: 42 },
    { x: 784, y: 334, w: 58, h: 50 },
    { x: 752, y: 302, w: 48, h: 36 },
  ];
  for (const c of crates) {
    ctx.fillStyle = '#8e6136';
    ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.strokeRect(c.x, c.y, c.w, c.h);
    ctx.fillStyle = '#4e351e';
    ctx.fillRect(c.x + 8, c.y, 6, c.h);
    ctx.fillRect(c.x + c.w - 14, c.y, 6, c.h);
    ctx.fillStyle = 'rgba(154, 228, 248, 0.34)';
    ctx.fillRect(c.x + 2, c.y + 2, c.w - 4, 10);
  }
  const sway = Math.sin(t * 2.1) * 1.5;
  ctx.fillStyle = retreated ? '#2d5c50' : '#4a3528';
  ctx.fillRect(862 + sway, 276, 58, 36);
  ctx.strokeRect(862 + sway, 276, 58, 36);
  ctx.restore();
}

function paintHeroStoryDeductionBadge(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(12, 42, 36, 0.94)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#5ef2c2';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#90ffe0';
  ctx.font = '700 13.5px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOLVED FROM THE STORY: Wash the false ledger', x + 14, y + 20, w - 28);
  ctx.fillStyle = '#f5ebd2';
  ctx.font = '600 13px Georgia, serif';
  ctx.fillText('"What rain washes, stone keeps" — Mill Proverb', x + 14, y + 41, w - 28);
  ctx.restore();
}

const COURTYARD_HOTSPOTS = [
  { id: 'use_chute', verb: 'USE', title: 'Bamboo Chute', pill: 'USE · Bamboo Chute with Brass Pin', primary: true, x: 486, y: 196, boxW: 132, boxH: 68, pillX: 688, pillY: 48, inspectText: 'A pivoted bamboo gutter spout above Kazu’s stall; a brass pin locks its river notch.' },
  { id: 'look_wall', verb: 'LOOK', title: 'Washed Boundary Stone', pill: 'LOOK · Washed Boundary Stone', primary: true, x: 612, y: 312, boxW: 188, boxH: 176, pillX: 624, pillY: 206, inspectText: 'Dry white chalk washes down to reveal twelve silver carved beneath the mossy stone.' },
  { id: 'talk_kazu', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 890, y: 348, boxW: 86, boxH: 112, pillX: 896, pillY: 196, inspectText: 'Broker Kazu glares beside his soaked tea crates beneath the dripping striped awning.' },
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
