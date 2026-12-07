export function renderScene01Courtyard(ctx, state, t = 0) {
  const cascade = state.cascade || {};
  const washRatio = Number.isFinite(cascade.washProgress) ? cascade.washProgress : 0.78;
  const physics = computeBambooChutePhysics(cascade, t);

  paintMountainMistBackdrop(ctx, {}, state.seed || 1, t);
  paintWetSlateFlagstones(ctx, 352, 504, (state.seed || 1) + 20);
  paintCedarEavesArchitecture(ctx, { pivotX: 558, edgeX: 356, edgeY: 212, seed: 5 }, 0.92, t);
  paintMossyStoneMasonryWall(ctx, { x: 186, y: 168, w: 188, h: 188 }, washRatio, 11);
  paintEmeraldStoneGlowPool(ctx, 286, 376, washRatio, t);

  paintKazuMarketStall(ctx, cascade.kazuRetreated, t);
  paintTeaWorkshopProps(ctx, { brazierX: 146, brazierY: 344, basketX: 52, basketY: 318, jarsX: 384, jarsY: 336, chuteX: 562, chuteY: 168, physics }, 0.9, t);

  paintLanternWaterReflections(
    ctx,
    [
      { x: 214, y: 392, radius: 132, color: '#ffbe55', alpha: 0.28 },
      { x: 742, y: 422, radius: 112, color: '#8ad9ec', alpha: 0.2 },
    ],
    364,
    17,
    t
  );
  paintShimmeringEavesDripHighlights(ctx, 356, 558, 212, 32, t);
  paintSurfacePuddleRipples(ctx, state.ripples || []);

  drawStorybookCharacterRig(ctx, 'kazu', cascade.kazuRetreated ? 842 : 792, 404, {
    facing: -1,
    scale: 1.0,
    glaring: true,
    soaked: Boolean(cascade.chalkWashed),
  });
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 358, state.sora?.y || 446, {
    facing: state.sora?.facing || 1,
    scale: 1.08,
    walkPhase: state.sora?.walkPhase || 0.35,
    isWalking: Boolean(state.sora?.isWalking),
    hookGlow: state.hoveredHotspotId === 'use_chute',
  });

  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.56, pivotX: 334, streakCount: 114 }, state.seed || 1, t);
}

export function getScene01Hotspots(state) {
  const washed = Boolean(state?.cascade?.chalkWashed);
  return COURTYARD_HOTSPOTS.map((spot) => {
    if (spot.id === 'look_wall' && washed) {
      return { ...spot, pill: 'LOOK · Carved Guild Share' };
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

function paintKazuMarketStall(ctx, retreated = false, t = 0) {
  ctx.save();
  paintWatercolorWashLayer(ctx, { x: 688, y: 236, w: 232, h: 160 }, ['#3a2b25', '#2a2221', '#1a1b20'], 19);
  ctx.fillStyle = '#533522';
  ctx.fillRect(698, 250, 14, 146);
  ctx.fillRect(898, 250, 14, 146);

  const stripes = 6;
  const sw = 236 / stripes;
  for (let i = 0; i < stripes; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#943c2c' : '#d5b988';
    ctx.beginPath();
    ctx.moveTo(684 + i * sw, 232);
    ctx.lineTo(684 + (i + 1) * sw, 232);
    ctx.lineTo(676 + (i + 1) * sw, 268);
    ctx.lineTo(676 + i * sw, 268);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#1b1410';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(682, 232, 236, 36);

  const crates = [
    { x: 716, y: 334, w: 54, h: 42 },
    { x: 774, y: 326, w: 58, h: 50 },
    { x: 742, y: 294, w: 48, h: 36 },
  ];
  for (const c of crates) {
    ctx.fillStyle = '#75502c';
    ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.strokeRect(c.x, c.y, c.w, c.h);
    ctx.fillStyle = 'rgba(130, 212, 236, 0.24)';
    ctx.fillRect(c.x + 2, c.y + 2, c.w - 4, 8);
  }
  const sway = Math.sin(t * 2.1) * 1.5;
  ctx.fillStyle = retreated ? '#264d44' : '#3a2a20';
  ctx.fillRect(838 + sway, 274, 58, 36);
  ctx.strokeRect(838 + sway, 274, 58, 36);
  ctx.restore();
}

const COURTYARD_HOTSPOTS = [
  { id: 'look_wall', verb: 'LOOK', title: 'Chalk-Washed Wall', pill: 'LOOK · Chalk-Washed Wall', primary: true, x: 280, y: 264, boxW: 156, boxH: 132, pillX: 188, pillY: 126, inspectText: 'Dry white chalk survives beneath cedar eaves while monsoon runoff reveals carved emerald shares.' },
  { id: 'use_chute', verb: 'USE', title: 'Bamboo Chute', pill: 'USE · Bamboo Chute with Brass Pin', primary: true, x: 562, y: 168, boxW: 128, boxH: 68, pillX: 574, pillY: 72, inspectText: 'A pivoted bamboo gutter spout above Kazu’s stall; a brass pin locks its river notch.' },
  { id: 'talk_kazu', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 794, y: 344, boxW: 84, boxH: 112, pillX: 826, pillY: 204, inspectText: 'Broker Kazu clutches his chalk ledger tightly beneath the dripping striped awning.' },
  { id: 'vault_door', verb: 'LOOK', title: 'Tea Vault Shoji', pill: 'LOOK · Tea Vault Door', primary: false, x: 78, y: 262, boxW: 92, boxH: 158, pillX: 88, pillY: 160, inspectText: 'Warm paper shoji lantern glow shelters Clerk Rin’s inner vault archive.' },
  { id: 'tea_baskets', verb: 'LOOK', title: 'Woven Tea Baskets', pill: 'LOOK · Tea Baskets', primary: false, x: 92, y: 340, boxW: 84, boxH: 48, pillX: 98, pillY: 310, inspectText: 'First-flush silver needle baskets sealed safely inside dry cedar shadow.' },
  { id: 'charcoal_brazier', verb: 'USE', title: 'Charcoal Brazier', pill: 'USE · Charcoal Brazier', primary: false, x: 146, y: 344, boxW: 52, boxH: 44, pillX: 146, pillY: 310, inspectText: 'Warm cedar embers keep ink and oil supple despite rising monsoon mist.' },
  { id: 'stoneware_jars', verb: 'LOOK', title: 'Stoneware Oil Jars', pill: 'LOOK · Stoneware Jars', primary: false, x: 396, y: 336, boxW: 64, boxH: 42, pillX: 396, pillY: 300, inspectText: 'Glazed jars and coiled hemp rope rest right along the diagonal rainline.' },
  { id: 'drain_grate', verb: 'LOOK', title: 'Courtyard Stone Drain', pill: 'LOOK · Stone Drain', primary: false, x: 730, y: 424, boxW: 140, boxH: 48, pillX: 730, pillY: 384, inspectText: 'Storm runoff carries dissolved white chalk straight down toward the bridge.' },
  { id: 'eaves_lantern', verb: 'LOOK', title: 'Paper Tea Lantern', pill: 'LOOK · Tea Lantern', primary: false, x: 214, y: 166, boxW: 44, boxH: 52, pillX: 214, pillY: 120, inspectText: 'Hand-oiled paper lantern casting golden warmth across dry cedar rafters.' },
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
