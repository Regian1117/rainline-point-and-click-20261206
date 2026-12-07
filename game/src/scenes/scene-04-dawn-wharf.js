export function renderScene04DawnWharf(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 67;
  // Luminous gold-rose sunrise river wharf palette
  const dawnPalette = {
    skyStops: ['#d97b6c', '#f2a86b', '#ffe19c'],
    farRidge: '#7c6472',
    midRidge: '#6a5b69',
    nearRidge: '#4f585e',
    teaRow: '#597468',
    mistTint: 'rgba(255, 224, 184, 0.36)',
  };

  paintMountainMistBackdrop(ctx, dawnPalette, seed, t);
  paintWatercolorWashLayer(ctx, { x: 0, y: 246, w: 1024, h: 132 }, ['#768899', '#9ea2a6', '#566d7e'], seed + 3);
  paintDawnHorizonSunReflections(ctx, 512, 246, 376, t);
  paintMooredTeaBarges(ctx);

  paintWharfCedarPier(ctx, 368, 516, seed + 11);
  paintHangingTeaLantern(ctx, 114, 154, 0.94, t);
  paintRewrittenWharfBoard(ctx, state, 364, 126, 422, 232);
  paintWharfWeirFloodgate(ctx, 894, 288, Boolean(state.wharfState?.weirSealed), t);

  // Sora raising carved stone proof beside Clerk Rin
  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 176, state.sora?.y || 484, {
    facing: 1,
    scale: 1.16,
    pose: 'raise_slab',
    walkPhase: state.sora?.walkPhase || 0.2,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'rin', 286, 478, {
    facing: -1,
    scale: 1.08,
  });
}

export function getScene04Hotspots() {
  return WHARF_HOTSPOTS.map((spot) => ({ ...spot }));
}

export function handleScene04Interaction(state, spot, equippedItem) {
  const rin = getVillager01RinProfile();
  const mei = getVillager09MeiProfile();
  if (spot.id === 'present_proof' || spot.id === 'seal_weir') {
    const token = spot.id === 'present_proof' ? 'present_proof' : 'seal_weir';
    const beatId = spot.id === 'present_proof' ? 'p12_b4_present_proof' : 'p12_b5_dawn_verdict';
    const res = evaluatePuzzle12Beat(beatId, token, state);
    state.storyAnswerRibbon = `Solved: ${res.answerLabel} · ${res.sourceStory}`;
    return { handled: true, mode: 'verdict', actionId: spot.id, result: res };
  }
  if (spot.id === 'talk_mei') {
    state.dialogue = { speaker: mei.displayName, portrait: 'mei', text: mei.washedLine };
    return { handled: true, mode: 'dialogue', actorId: 'mei' };
  }
  state.dialogue = {
    speaker: spot.id === 'talk_rin' ? rin.displayName : spot.title,
    portrait: 'rin',
    text: spot.id === 'talk_rin' ? rin.washedLine : spot.inspectText,
  };
  return { handled: true, mode: 'inspect', hotspotId: spot.id, equippedId: equippedItem?.id || null };
}

function paintMooredTeaBarges(ctx) {
  ctx.save();
  const barges = [
    { x: 54, y: 266, w: 126, h: 24 },
    { x: 644, y: 268, w: 112, h: 22 },
  ];
  for (const b of barges) {
    ctx.fillStyle = '#47362b';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x + b.w, b.y);
    ctx.lineTo(b.x + b.w - 14, b.y + b.h);
    ctx.lineTo(b.x + 14, b.y + b.h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6c4d35';
    ctx.fillRect(b.x + 24, b.y - 18, b.w - 48, 18);
  }
  ctx.restore();
}

function paintWharfCedarPier(ctx, yTop, yBottom, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: yTop, w: 1024, h: yBottom - yTop }, ['#8a613c', '#6e4c2e', '#523822'], seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(34, 22, 12, 0.54)';
  ctx.lineWidth = 2.2;
  for (let y = yTop + 18; y < yBottom; y += 26) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
  }
  for (const px of [96, 336, 792, 968]) {
    ctx.fillStyle = '#4d321d';
    ctx.fillRect(px - 10, yTop - 22, 20, 44);
    ctx.strokeStyle = '#22140a';
    ctx.strokeRect(px - 10, yTop - 22, 20, 44);
  }
  ctx.restore();
}

function paintRewrittenWharfBoard(ctx, state, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#4f311b';
  ctx.fillRect(x - 10, y + h, 14, 34);
  ctx.fillRect(x + w - 4, y + h, 14, 34);

  paintWarmParchmentCard(ctx, x, y, w, h, '#5b391e', 3.4);
  paintDockFramePanel(ctx, x + 10, y + 10, w - 20, 52, '#222b33', '#d4a64a', 2);
  drawMeasuredCrispText(ctx, 'GUILD WHARF BOARD', x + w * 0.5, y + 26, w - 36, 17, '#ffe494', 'center');
  drawMeasuredCrispText(ctx, 'RE-READ: 6 CHANGED CONTRACTS', x + w * 0.5, y + 48, w - 36, 14, '#7cf7ce', 'center');

  // Two giant, bold 20px+ priced contract rows legible at 245px
  const rows = [
    { title: '1. BOLT SLUICE · Uses Brass Pin', sub: "Holds flood, saves Rin's stall — Kazu remembers", y: y + 74 },
    { title: '2. PRESENT CARVED SHARE', sub: 'Clears mill debt — Wharf opens', y: y + 150 },
  ];
  for (const row of rows) {
    paintDockFramePanel(ctx, x + 12, row.y, w - 24, 68, 'rgba(255, 250, 236, 0.94)', '#7a522a', 2);
    drawMeasuredCrispText(ctx, row.title, x + 24, row.y + 23, w - 48, 20, '#1e130b', 'left');
    drawMeasuredCrispText(ctx, row.sub, x + 24, row.y + 50, w - 48, 15, '#195745', 'left');
  }
  ctx.restore();
}

const WHARF_HOTSPOTS = [
  { id: 'present_proof', verb: 'VERDICT', title: 'Guild Wharf Board', pill: 'PRESENT CARVED PROOF', primary: true, x: 575, y: 242, boxW: 422, boxH: 232, pillX: 575, pillY: 72, inspectText: 'Six rewritten emerald guild contracts stand unobstructed on the Dawn Wharf Board.' },
  { id: 'seal_weir', verb: 'VERDICT', title: 'Harbor Weir Wheel', pill: 'SEAL THE WEIR', primary: true, x: 894, y: 288, boxW: 114, boxH: 176, pillX: 894, pillY: 122, inspectText: 'Cast bronze floodgate wheel holding back the dawn monsoon harbor surge.' },
  { id: 'talk_rin', verb: 'TALK', title: 'Clerk Rin', pill: 'TALK · Clerk Rin', primary: false, x: 286, y: 418, boxW: 72, boxH: 112, pillX: 286, pillY: 324, inspectText: 'Clerk Rin stands ready with the witnessed guild docket.' },
  { id: 'talk_mei', verb: 'TALK', title: 'Archivist Mei', pill: 'TALK · Archivist Mei', primary: false, x: 332, y: 408, boxW: 68, boxH: 96, pillX: 332, pillY: 330, inspectText: 'Archivist Mei cross-checks carved debt slabs against the harbor board.' },
  { id: 'moored_barge', verb: 'LOOK', title: 'Dawn Tea Barge', pill: 'LOOK · Tea Barge', primary: false, x: 116, y: 268, boxW: 120, boxH: 48, pillX: 116, pillY: 224, inspectText: 'Moored river barge riding clear above the morning mist.' },
  { id: 'harbor_lantern', verb: 'LOOK', title: 'Wharf Beacon Lantern', pill: 'LOOK · Wharf Beacon', primary: false, x: 114, y: 154, boxW: 46, boxH: 54, pillX: 114, pillY: 108, inspectText: 'Dawn beacon answering Watchtower Juro’s ochre flare.' },
  { id: 'crate_manifest', verb: 'LOOK', title: 'Pier Cargo Roll', pill: 'LOOK · Cargo Roll', primary: false, x: 146, y: 424, boxW: 76, boxH: 54, pillX: 146, pillY: 374, inspectText: 'Eight honest tea chests matching Saki’s alder tally stick.' },
  { id: 'weir_gauge', verb: 'LOOK', title: 'Harbor Tide Gauge', pill: 'LOOK · Tide Gauge', primary: false, x: 968, y: 342, boxW: 48, boxH: 88, pillX: 944, pillY: 268, inspectText: 'Morning river tide steadies two cubits below the pier cap.' },
  { id: 'dawn_pier_bell', verb: 'USE', title: 'Harbor Dawn Bell', pill: 'USE · Dawn Bell', primary: false, x: 336, y: 348, boxW: 48, boxH: 56, pillX: 336, pillY: 294, inspectText: 'Brass harbor bell announcing settlement of valley contracts.' },
];

import { paintMountainMistBackdrop } from '../art/art-mountain-mist.js';
import { paintWharfWeirFloodgate } from '../art/art-waterwheel-river.js';
import { paintDawnHorizonSunReflections } from '../art/art-lantern-reflections.js';
import { paintHangingTeaLantern } from '../art/art-cedar-eaves.js';
import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { drawStorybookCharacterRig } from '../visual/painterly-character-rig.js';
import { evaluatePuzzle12Beat } from '../puzzles/puzzle-12-wharf-reckoning.js';
import { getVillager01RinProfile } from '../villagers/villager-01-rin.js';
import { getVillager09MeiProfile } from '../villagers/villager-09-mei.js';
import { drawMeasuredCrispText, paintDockFramePanel, paintWarmParchmentCard } from '../hud/dock-memory-satchel-ui.js';