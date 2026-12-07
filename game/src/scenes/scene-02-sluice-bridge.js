export function renderScene02SluiceBridge(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 23;
  const jadePalette = {
    skyStops: ['#143437', '#2b6963', '#7ab5a9'],
    farRidge: '#1c4445',
    midRidge: '#265b59',
    teaRow: '#336b58',
    mistTint: 'rgba(196, 242, 236, 0.28)',
  };

  paintMountainMistBackdrop(ctx, jadePalette, seed, t);
  paintWaterwheelRiverGorge(ctx, { riverTop: 338, riverH: 166, wheelX: 288, wheelY: 312, wheelR: 88, seed }, 0.56, t);
  paintBridgeStoneDeckAndParapet(ctx, seed);
  paintStoneBridgeArchway(ctx, 730, 174, 186, 206, seed + 5);
  paintBridgeEmeraldAbutment(ctx, 464, 218, 136, 148, t);

  paintHangingTeaLantern(ctx, 184, 204, 0.78, t);
  paintHangingTeaLantern(ctx, 756, 212, 0.84, t);
  paintLanternWaterReflections(
    ctx,
    [
      { x: 288, y: 416, radius: 130, color: '#6ff2c8', alpha: 0.24 },
      { x: 756, y: 404, radius: 118, color: '#ffc25c', alpha: 0.24 },
    ],
    350,
    seed + 9,
    t
  );

  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 196, state.sora?.y || 386, {
    facing: state.sora?.facing || 1,
    scale: 1.04,
    walkPhase: state.sora?.walkPhase || 0.2,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'kazu', 822, 366, {
    facing: -1,
    scale: 1.0,
    glaring: true,
    soaked: true,
  });

  paintMonsoonRainAtmosphere(ctx, { eavesSlope: 0.24, pivotX: 112, streakCount: 98 }, seed, t);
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
      text: 'The carved green bridge abutment reads Twelve Silver Guild Share—matching the courtyard wall.',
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
  state.dialogue = {
    speaker: spot.title,
    portrait: 'rin',
    text: spot.inspectText,
  };
  return { handled: true, mode: 'inspect', hotspotId: spot.id };
}

function paintBridgeStoneDeckAndParapet(ctx, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: 294, w: 1024, h: 72 }, ['#435451', '#2c3a3a', '#1d2829'], seed);
  ctx.save();
  ctx.strokeStyle = '#141d1d';
  ctx.lineWidth = 2.4;
  ctx.fillStyle = '#334241';
  ctx.fillRect(0, 286, 1024, 22);
  ctx.strokeRect(0, 286, 1024, 22);

  for (let x = 32; x < 1024; x += 88) {
    ctx.fillStyle = '#4c5f5a';
    ctx.fillRect(x, 266, 22, 42);
    ctx.strokeRect(x, 266, 22, 42);
    paintGouacheDabCluster(ctx, x + 11, 272, 12, 6, '#43795e', 3, seed + x);
  }
  ctx.restore();
}

function paintBridgeEmeraldAbutment(ctx, x, y, w, h, t) {
  paintEmeraldStoneGlowPool(ctx, x + w * 0.5, y + h - 8, 0.94, t);
  ctx.save();
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#2e4342', '#1d2d2f', '#152024'], 44);
  ctx.strokeStyle = '#111a1b';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);

  ctx.fillStyle = '#5bf5c4';
  ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MILL SHARE:', x + w * 0.5, y + 40);
  ctx.fillText('12 SILVER', x + w * 0.5, y + 62);
  ctx.fillStyle = '#8ef8d8';
  ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
  ctx.fillText('GUILD WEIR', x + w * 0.5, y + 92);
  ctx.fillText('CARVED IN STONE', x + w * 0.5, y + 116);
  ctx.restore();
}

const BRIDGE_HOTSPOTS = [
  { id: 'inspect_emerald_stone', verb: 'LOOK', title: 'Carved Emerald Share', pill: 'LOOK · Carved Emerald Share', primary: true, x: 532, y: 288, boxW: 136, boxH: 146, pillX: 532, pillY: 146, inspectText: 'Luminous emerald numerals on the bridge pier confirm the twelve-silver mill-hand share.' },
  { id: 'talk_kazu', verb: 'TALK', title: 'Broker Kazu', pill: 'TALK · Broker Kazu', primary: true, x: 822, y: 312, boxW: 86, boxH: 118, pillX: 822, pillY: 176, inspectText: 'Kazu glares beneath the mossy bridge arch, storm spray dripping from his cloak.' },
  { id: 'cedar_waterwheel', verb: 'USE', title: 'Cedar Sluice Wheel', pill: 'USE · Cedar Sluice Wheel', primary: false, x: 288, y: 312, boxW: 164, boxH: 164, pillX: 288, pillY: 204, inspectText: 'Giant undershot cedar wheel churning jade river water toward the lower weir.' },
  { id: 'axle_bearing', verb: 'USE', title: 'Seized Axle Bearing', pill: 'USE · Axle Bearing', primary: false, x: 288, y: 312, boxW: 48, boxH: 48, pillX: 288, pillY: 360, inspectText: 'Warmed camellia oil frees the salt-stiffened main wheel bearing.' },
  { id: 'sluice_pawl', verb: 'USE', title: 'Iron Sluice Pawl', pill: 'USE · Iron Sluice Pawl', primary: false, x: 382, y: 304, boxW: 54, boxH: 46, pillX: 382, pillY: 256, inspectText: 'Elder Matsu’s spline gear key engages the bridge shaft pawls.' },
  { id: 'bridge_lantern', verb: 'LOOK', title: 'Stone Bridge Lantern', pill: 'LOOK · Bridge Lantern', primary: false, x: 184, y: 204, boxW: 46, boxH: 52, pillX: 184, pillY: 152, inspectText: 'Warm paper lantern casting amber reflections onto the jade gorge.' },
  { id: 'moss_parapet', verb: 'LOOK', title: 'Mossy Stone Parapet', pill: 'LOOK · Stone Parapet', primary: false, x: 108, y: 292, boxW: 86, boxH: 44, pillX: 108, pillY: 254, inspectText: 'Cut river basalt covered in slick emerald moss.' },
  { id: 'archway_drain', verb: 'LOOK', title: 'Archway Runoff Grate', pill: 'LOOK · Archway Drain', primary: false, x: 756, y: 332, boxW: 66, boxH: 46, pillX: 756, pillY: 292, inspectText: 'Rainwater cascades down the moss arch into the lower channel.' },
  { id: 'river_charter_post', verb: 'LOOK', title: 'Charter Boundary Post', pill: 'LOOK · Charter Post', primary: false, x: 652, y: 292, boxW: 58, boxH: 62, pillX: 652, pillY: 238, inspectText: 'Pre-storm barge bylaws match the watermark cut into the bridge pier.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintMonsoonRainAtmosphere } from '../art/art-monsoon-rain.js';
import { paintStoneBridgeArchway } from '../art/art-stone-masonry.js';
import { paintWaterwheelRiverGorge } from '../art/art-waterwheel-river.js';
import { paintLanternWaterReflections, paintEmeraldStoneGlowPool } from '../art/art-lantern-reflections.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer, paintGouacheDabCluster } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle02Beat } from '../puzzles/puzzle-02-sluice-gear.js';
import { getVillager02KazuProfile } from '../villagers/villager-02-kazu.js';
import { getVillager04TomaProfile } from '../villagers/villager-04-toma.js';
