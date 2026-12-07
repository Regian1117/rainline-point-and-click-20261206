export function renderScene02SluiceBridge(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 23;
  const jadePalette = {
    skyStops: ['#558486', '#82b6b0', '#cae5de'],
    farRidge: '#3b6768',
    midRidge: '#487976',
    nearRidge: '#335d58',
    teaRow: '#458068',
    mistTint: 'rgba(220, 248, 242, 0.34)',
  };

  paintMountainMistBackdrop(ctx, jadePalette, seed, t);
  paintWaterwheelRiverGorge(ctx, { riverTop: 356, riverH: 160, wheelX: 224, wheelY: 332, wheelR: 102, seed }, 0.56, t);
  paintBridgeStoneDeckAndParapet(ctx, seed);
  paintStoneBridgeArchway(ctx, 742, 176, 214, 228, seed + 5);
  paintBridgeEmeraldAbutment(ctx, 424, 204, 226, 196, t, seed + 12);

  paintHangingTeaLantern(ctx, 132, 206, 0.88, t);
  paintHangingTeaLantern(ctx, 782, 206, 0.92, t + 0.9);
  paintLanternWaterReflections(
    ctx,
    [
      { x: 224, y: 432, radius: 136, color: '#74f5cc', alpha: 0.28 },
      { x: 782, y: 422, radius: 122, color: '#ffc25c', alpha: 0.28 },
    ],
    364,
    seed + 9,
    t
  );

  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 346, state.sora?.y || 446, {
    facing: state.sora?.facing || 1,
    scale: 1.16,
    pose: 'kneel_inspect',
    walkPhase: state.sora?.walkPhase || 0.2,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'kazu', 846, 404, {
    facing: -1,
    scale: 1.08,
    glaring: true,
    soaked: true,
  });

  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.18, pivotX: 112, streakCount: 94 }, seed, t);
}

export function getScene02Hotspots() {
  return BRIDGE_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene02Interaction(state, spot, equippedItem) {
  const kazu = getVillager02KazuProfile();
  const toma = getVillager04TomaProfile();
  if (spot.id === 'inspect_emerald_stone') {
    const res = evaluatePuzzle02Beat('p02_b3_abutment_wash', equippedItem?.id || 'jade_token');
    state.storyAnswerRibbon = `Solved: ${res.answerLabel} · ${res.sourceStory}`;
    state.dialogue = {
      speaker: toma.displayName,
      portrait: 'toma',
      text: 'The carved green bridge abutment reads Twelve Silver Mill Share—matching the courtyard wall.',
    };
    return { handled: true, mode: 'puzzle', result: res };
  }
  if (spot.id === 'talk_kazu') {
    state.dialogue = {
      speaker: kazu.displayName,
      portrait: 'kazu',
      text: '"You diverted the spout! Even the bridge abutment stone is glowing with mill shares now."',
    };
    return { handled: true, mode: 'dialogue', actorId: 'kazu' };
  }
  state.dialogue = { speaker: spot.title, portrait: 'rin', text: spot.inspectText };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

function paintBridgeStoneDeckAndParapet(ctx, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: 318, w: 1024, h: 86 }, ['#617572', '#475959', '#324244'], seed);
  paintCutStoneBlocks(ctx, 0, 318, 1024, 86, seed + 3, true);
  ctx.save();
  ctx.strokeStyle = '#192222';
  ctx.lineWidth = 2.4;
  ctx.fillStyle = '#4e6360';
  ctx.fillRect(0, 304, 1024, 24);
  ctx.strokeRect(0, 304, 1024, 24);

  for (let x = 28; x < 1024; x += 96) {
    ctx.fillStyle = '#627872';
    ctx.fillRect(x, 282, 24, 46);
    ctx.strokeRect(x, 282, 24, 46);
    paintGouacheDabCluster(ctx, x + 12, 288, 14, 7, '#518c6d', 3, seed + x);
  }
  ctx.restore();
}

function paintBridgeEmeraldAbutment(ctx, x, y, w, h, t, seed) {
  paintEmeraldStoneGlowPool(ctx, x + w * 0.5, y + h - 8, 0.96, t);
  ctx.save();
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#415957', '#2b3e40', '#1d2b2e'], seed);
  paintCutStoneBlocks(ctx, x, y, w, h, seed, true);
  ctx.strokeStyle = '#162021';
  ctx.lineWidth = 3.2;
  ctx.strokeRect(x, y, w, h);

  // Bold 21px high-contrast carved emerald share plaque legible at 245px
  ctx.fillStyle = 'rgba(13, 30, 31, 0.88)';
  ctx.fillRect(x + 12, y + 26, w - 24, 132);
  ctx.strokeStyle = '#67f8ca';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(x + 12, y + 26, w - 24, 132);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#92ffe0';
  ctx.font = '700 21px "Segoe UI", Arial, sans-serif';
  ctx.fillText('MILL SHARE:', x + w * 0.5, y + 58, w - 34);
  ctx.fillStyle = '#6effcf';
  ctx.font = '700 22px "Segoe UI", Arial, sans-serif';
  ctx.fillText('12 SILVER', x + w * 0.5, y + 92, w - 34);
  ctx.fillStyle = '#d4fff0';
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText('CARVED IN STONE', x + w * 0.5, y + 128, w - 34);
  ctx.restore();
}

const BRIDGE_HOTSPOTS = [
  { id: 'inspect_emerald_stone', verb: 'LOOK', title: 'Carved Emerald Share', pill: 'LOOK · Carved Emerald Share', primary: true, x: 536, y: 300, boxW: 226, boxH: 196, pillX: 536, pillY: 132, inspectText: 'Luminous emerald numerals on the bridge pier confirm the twelve-silver mill-hand share.' },
  { id: 'talk_kazu', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 846, y: 340, boxW: 86, boxH: 118, pillX: 846, pillY: 184, inspectText: 'Kazu glares beneath the mossy bridge arch, storm spray dripping from his cloak.' },
  { id: 'cedar_waterwheel', verb: 'USE', title: 'Cedar Sluice Wheel', pill: 'USE · Cedar Sluice Wheel', primary: false, x: 224, y: 332, boxW: 184, boxH: 184, pillX: 224, pillY: 204, inspectText: 'Giant undershot cedar wheel churning jade river water toward the lower weir.' },
  { id: 'axle_bearing', verb: 'USE', title: 'Seized Axle Bearing', pill: 'USE · Axle Bearing', primary: false, x: 224, y: 332, boxW: 48, boxH: 48, pillX: 224, pillY: 368, inspectText: 'Warmed camellia oil frees the salt-stiffened main wheel bearing.' },
  { id: 'sluice_pawl', verb: 'USE', title: 'Iron Sluice Pawl', pill: 'USE · Iron Sluice Pawl', primary: false, x: 356, y: 318, boxW: 54, boxH: 46, pillX: 356, pillY: 266, inspectText: 'Elder Matsu’s spline gear key engages the bridge shaft pawls.' },
  { id: 'bridge_lantern', verb: 'LOOK', title: 'Stone Bridge Lantern', pill: 'LOOK · Bridge Lantern', primary: false, x: 132, y: 206, boxW: 46, boxH: 52, pillX: 132, pillY: 152, inspectText: 'Crimson-gold paper lantern casting amber reflections onto the jade gorge.' },
  { id: 'moss_parapet', verb: 'LOOK', title: 'Mossy Stone Parapet', pill: 'LOOK · Stone Parapet', primary: false, x: 108, y: 312, boxW: 86, boxH: 44, pillX: 108, pillY: 268, inspectText: 'Cut river basalt covered in slick emerald moss.' },
  { id: 'archway_drain', verb: 'LOOK', title: 'Archway Runoff Grate', pill: 'LOOK · Archway Drain', primary: false, x: 782, y: 344, boxW: 66, boxH: 46, pillX: 782, pillY: 300, inspectText: 'Rainwater cascades down the moss arch into the lower channel.' },
  { id: 'river_charter_post', verb: 'LOOK', title: 'Charter Boundary Post', pill: 'LOOK · Charter Post', primary: false, x: 678, y: 312, boxW: 58, boxH: 62, pillX: 678, pillY: 254, inspectText: 'Pre-storm barge bylaws match the watermark cut into the bridge pier.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintStoneBridgeArchway } from '../art/art-stone-masonry.js';
import { paintWaterwheelRiverGorge } from '../art/art-waterwheel-river.js';
import { paintLanternWaterReflections, paintEmeraldStoneGlowPool } from '../art/art-lantern-reflections.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer, paintGouacheDabCluster, paintCutStoneBlocks } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle02Beat } from '../puzzles/puzzle-02-sluice-gear.js';
import { getVillager02KazuProfile } from '../villagers/villager-02-kazu.js';
import { getVillager04TomaProfile } from '../villagers/villager-04-toma.js';