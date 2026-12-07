export function renderDiegeticWitnessCue(ctx, x, y, cueText, sentiment = 0) {
  if (!cueText) return;
  ctx.save();
  ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
  const measured = Math.ceil(ctx.measureText(cueText).width);
  const w = Math.min(340, measured + 28);
  const h = 28;
  const rx = Math.max(16, Math.min(1008 - w, x - w * 0.5));
  const ry = Math.max(40, Math.min(460, y));
  const borderColor = sentiment < 0 ? '#e6b577' : '#83c4a8';

  paintDockFramePanel(ctx, rx, ry, w, h, 'rgba(18, 22, 28, 0.88)', borderColor, 1.8, 10);
  drawMeasuredCrispText(ctx, cueText, rx + w * 0.5, ry + h * 0.5, w - 24, 14, '#fbf2dd', 'center');
  ctx.restore();
}

export function renderStorybookSpeechBubble(ctx, state, paintPortrait) {
  const cfg = state?.speechBubble;
  const text = state?.dialogue?.text;
  if (!cfg?.visible || !text) return;

  const x = cfg.x ?? 16;
  const y = cfg.y ?? 40;
  const w = cfg.w ?? 474;
  const h = cfg.h ?? 148;
  const tailX = cfg.tailX ?? x + 110;
  const tailY = cfg.tailY ?? y + h + 38;
  const baseLeft = Math.max(x + 36, Math.min(x + w - 76, tailX - 18));
  const baseRight = baseLeft + 26;

  ctx.save();
  ctx.fillStyle = 'rgba(16, 12, 8, 0.25)';
  ctx.fillRect(x + 4, y + 5, w, h);

  paintWarmParchmentCard(ctx, x, y, w, h, '#5b391e', 2.8);

  // Direct speech tail pointing down to physical speaker
  ctx.fillStyle = '#edd6ad';
  ctx.strokeStyle = '#5b391e';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(baseLeft, y + h - 2);
  ctx.lineTo(tailX, tailY);
  ctx.lineTo(baseRight, y + h - 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cover inner tail seam cleanly
  ctx.fillStyle = '#efdbb3';
  ctx.fillRect(baseLeft - 2, y + h - 6, 30, 5);

  const portraitId = state.dialogue?.portrait || 'rin';
  if (typeof paintPortrait === 'function') {
    paintPortrait(ctx, portraitId, x + 12, y + 12, 72, 72);
  }

  const speaker = state.dialogue?.speaker || WITNESS_TITLES[portraitId] || 'Clerk Rin';
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  const titleWidth = Math.min(150, Math.ceil(ctx.measureText(speaker).width));
  drawMeasuredCrispText(ctx, speaker, x + 96, y + 24, 150, 15, '#593314', 'left');

  const whisper = formatWitnessWhisper(state.witnessLog?.[portraitId]);
  const whisperWidth = w - 128 - titleWidth;
  if (whisper && whisperWidth > 0) {
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillStyle = '#765738';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(whisper, x + w - 16, y + 24, whisperWidth);
  }

  paintParchmentBubbleLines(ctx, text, x + 96, y + 52, w - 108);
  ctx.restore();
}

export function renderSceneWitnessTags(ctx, state, actorPositions = []) {
  for (const pos of actorPositions) {
    const cue = formatDiegeticWitnessCue(state, pos.actorId);
    if (!cue) continue;
    const witness = state.witnessLog[pos.actorId];
    const title = WITNESS_TITLES[pos.actorId] || pos.actorId.charAt(0).toUpperCase() + pos.actorId.slice(1);
    const note = cue.slice(cue.indexOf(':') + 2);
    const detail = note === 'diverted spout' ? 'Guarding his crates' : formatWitnessWhisper(witness, note);
    renderDiegeticWitnessCue(ctx, pos.x, pos.y, `${title} · ${detail}`, witness.sentiment || 0);
  }
}

export function formatWitnessLedgerSummaryLine(state, actorId) {
  const rows = summarizeVillageMemoryRows(state, 5);
  const match = rows.find((r) => r.actorId === actorId);
  return match ? match.formatted : `${String(actorId).toUpperCase()} · NO RECORD`;
}

function formatWitnessWhisper(witness, note = witness?.lastNote) {
  const cleanNote = note?.trim();
  if (!cleanNote) return '';
  return MEMORY_WHISPERS[cleanNote.toLowerCase()] ||
    `${witness.lastChannel === 'HEARD' ? 'Heard' : 'Saw'} ${cleanNote}`;
}

function paintParchmentBubbleLines(ctx, text, x, y, maxWidth) {
  ctx.save();
  ctx.font = '700 21px Georgia, "Times New Roman", serif';
  ctx.fillStyle = '#24150b';
  ctx.textBaseline = 'middle';
  const words = String(text).split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const cand = current ? `${current} ${word}` : word;
    if (ctx.measureText(cand).width <= maxWidth) {
      current = cand;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  const capped = lines.slice(0, 4);
  for (let i = 0; i < capped.length; i += 1) {
    ctx.fillText(capped[i], x, y + i * 23, maxWidth);
  }
  ctx.restore();
}

const WITNESS_TITLES = {
  rin: 'Clerk Rin',
  kazu: 'Broker Kazu',
  matsu: 'Elder Matsu',
};

const MEMORY_WHISPERS = {
  spout: 'Saw you turn the spout',
  'you turn the bamboo spout': 'Saw you turn the spout',
  crates: 'Saw his tea crates wash clean',
  'diverted spout': 'Saw his tea crates wash clean',
  'his crates wash clean': 'Saw his tea crates wash clean',
  rumor: 'Heard you kept the dry seal',
};

import { formatDiegeticWitnessCue, summarizeVillageMemoryRows } from '../core/npc-witness-memory.js';
import { drawMeasuredCrispText, paintDockFramePanel, paintWarmParchmentCard } from '../hud/dock-memory-satchel-ui.js';
