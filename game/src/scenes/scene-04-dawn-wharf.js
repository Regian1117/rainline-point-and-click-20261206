export function renderScene04DawnWharf(ctx, state, t = 0) {
  const seed = (state.seed || 1) + 67;
  const dawnPalette = {
    skyStops: ['#24374a', '#706a6f', '#e9aa5c'],
    farRidge: '#364454',
    midRidge: '#4f5560',
    teaRow: '#405356',
    mistTint: 'rgba(255, 224, 166, 0.24)',
  };

  paintMountainMistBackdrop(ctx, dawnPalette, seed, t);
  paintWatercolorWashLayer(ctx, { x: 0, y: 248, w: 1024, h: 132 }, ['#355162', '#4a606c', '#233542'], seed + 3);
  paintDawnHorizonSunReflections(ctx, 540, 248, 378, t);
  paintMooredTeaBarges(ctx);

  paintWharfCedarPier(ctx, 366, 504, seed + 11);
  paintHangingTeaLantern(ctx, 148, 156, 0.9, t);
  paintRewrittenWharfBoard(ctx, state, 326, 154, 268, 198);
  paintWharfWeirFloodgate(ctx, 832, 276, Boolean(state.wharfState?.weirSealed), t);

  drawStorybookCharacterRig(ctx, 'sora', state.sora?.x || 228, state.sora?.y || 456, {
    facing: 1,
    scale: 1.06,
    walkPhase: state.sora?.walkPhase || 0.2,
    isWalking: Boolean(state.sora?.isWalking),
  });
  drawStorybookCharacterRig(ctx, 'rin', 654, 442, {
    facing: -1,
    scale: 1.02,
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
    { x: 62, y: 266, w: 122, h: 24 },
    { x: 644, y: 268, w: 112, h: 22 },
  ];
  for (const b of barges) {
    ctx.fillStyle = '#252932';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x + b.w, b.y);
    ctx.lineTo(b.x + b.w - 14, b.y + b.h);
    ctx.lineTo(b.x + 14, b.y + b.h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#37312e';
    ctx.fillRect(b.x + 24, b.y - 18, b.w - 48, 18);
  }
  ctx.restore();
}

function paintWharfCedarPier(ctx, yTop, yBottom, seed) {
  paintWatercolorWashLayer(ctx, { x: 0, y: yTop, w: 1024, h: yBottom - yTop }, ['#5b412a', '#433020', '#2b1e14'], seed);
  ctx.save();
  ctx.strokeStyle = 'rgba(20, 14, 10, 0.56)';
  ctx.lineWidth = 2.2;
  for (let y = yTop + 18; y < yBottom; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  for (const px of [96, 286, 616, 932]) {
    ctx.fillStyle = '#332215';
    ctx.fillRect(px - 10, yTop - 22, 20, 44);
    ctx.strokeStyle = '#18100a';
    ctx.strokeRect(px - 10, yTop - 22, 20, 44);
  }
  ctx.restore();
}

function paintRewrittenWharfBoard(ctx, state, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#3f2818';
  ctx.fillRect(x - 10, y + h, 14, 34);
  ctx.fillRect(x + w - 4, y + h, 14, 34);

  paintDockFramePanel(ctx, x, y, w, h, '#191d22', '#e0b85c', 3.4);
  drawMeasuredCrispText(ctx, 'GUILD WHARF BOARD', x + w * 0.5, y + 20, w - 24, 15, '#ffe088', 'center');
  drawMeasuredCrispText(ctx, 'RE-READ: 6 CHANGED CONTRACTS', x + w * 0.5, y + 42, w - 20, 12, '#6df4c8', 'center');

  const contracts = getWharfChangedContracts();
  for (let i = 0; i < 6; i += 1) {
    const item = contracts[i];
    const rowY = y + 66 + i * 21;
    const text = item ? item.title : `${i + 1}. VERIFIED GUILD SHARE`;
    const color = state.wharfState?.proofPresented ? '#9affdf' : '#65edc2';
    drawMeasuredCrispText(ctx, text, x + 16, rowY, w - 32, 13, color, 'left');
  }
  ctx.restore();
}

const WHARF_HOTSPOTS = [
  { id: 'present_proof', verb: 'VERDICT', title: 'Guild Wharf Board', pill: 'PRESENT CARVED PROOF', primary: true, x: 460, y: 253, boxW: 268, boxH: 198, pillX: 460, pillY: 104, inspectText: 'Six rewritten emerald guild contracts stand unobstructed on the Dawn Wharf Board.' },
  { id: 'seal_weir', verb: 'VERDICT', title: 'Harbor Weir Wheel', pill: 'SEAL THE WEIR', primary: true, x: 832, y: 276, boxW: 114, boxH: 168, pillX: 832, pillY: 128, inspectText: 'Cast bronze floodgate wheel holding back the dawn monsoon harbor surge.' },
  { id: 'talk_rin', verb: 'TALK', title: 'Clerk Rin', pill: 'TALK · Clerk Rin', primary: false, x: 654, y: 392, boxW: 72, boxH: 112, pillX: 654, pillY: 316, inspectText: 'Clerk Rin stands ready with the witnessed guild docket.' },
  { id: 'talk_mei', verb: 'TALK', title: 'Archivist Mei', pill: 'TALK · Archivist Mei', primary: false, x: 702, y: 382, boxW: 68, boxH: 96, pillX: 702, pillY: 320, inspectText: 'Archivist Mei cross-checks carved debt slabs against the harbor board.' },
  { id: 'moored_barge', verb: 'LOOK', title: 'Dawn Tea Barge', pill: 'LOOK · Tea Barge', primary: false, x: 122, y: 268, boxW: 120, boxH: 48, pillX: 122, pillY: 224, inspectText: 'Moored river barge riding clear above the morning mist.' },
  { id: 'harbor_lantern', verb: 'LOOK', title: 'Wharf Beacon Lantern', pill: 'LOOK · Wharf Beacon', primary: false, x: 148, y: 156, boxW: 46, boxH: 54, pillX: 148, pillY: 110, inspectText: 'Dawn beacon answering Watchtower Juro’s ochre flare.' },
  { id: 'crate_manifest', verb: 'LOOK', title: 'Pier Cargo Roll', pill: 'LOOK · Cargo Roll', primary: false, x: 198, y: 408, boxW: 76, boxH: 54, pillX: 198, pillY: 360, inspectText: 'Eight honest tea chests matching Saki’s alder tally stick.' },
  { id: 'weir_gauge', verb: 'LOOK', title: 'Harbor Tide Gauge', pill: 'LOOK · Tide Gauge', primary: false, x: 928, y: 322, boxW: 48, boxH: 88, pillX: 912, pillY: 256, inspectText: 'Morning river tide steadies two cubits below the pier cap.' },
  { id: 'dawn_pier_bell', verb: 'USE', title: 'Harbor Dawn Bell', pill: 'USE · Dawn Bell', primary: false, x: 286, y: 324, boxW: 48, boxH: 56, pillX: 286, pillY: 274, inspectText: 'Brass harbor bell announcing settlement of valley contracts.' },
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
import { getWharfChangedContracts } from '../world/world-reread-archive.js';
import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
