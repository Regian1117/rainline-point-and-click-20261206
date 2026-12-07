export function renderDiegeticWitnessCue(ctx, x, y, cueText, sentiment = 0) {
  if (!cueText) return;
  ctx.save();
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  const measured = Math.ceil(ctx.measureText(cueText).width);
  const w = Math.min(340, Math.max(168, measured + 28));
  const h = 32;
  const rx = Math.max(16, Math.min(1008 - w, x - w * 0.5));
  const ry = Math.max(40, Math.min(460, y));
  const borderColor = sentiment < 0 ? '#f7b267' : '#6af0c7';

  paintDockFramePanel(ctx, rx, ry, w, h, 'rgba(18, 22, 28, 0.94)', borderColor, 2.4);
  drawMeasuredCrispText(ctx, cueText, rx + w * 0.5, ry + 16, w - 18, 15, '#fbf7ec', 'center');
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

  const speaker = String(state.dialogue?.speaker || 'CLERK RIN').toUpperCase();
  drawMeasuredCrispText(ctx, speaker, x + 96, y + 24, 150, 15, '#593314', 'left');

  const count = Math.max(18, state.rememberedDeedCount || state.deeds?.length || 18);
  paintDockFramePanel(ctx, x + 236, y + 12, w - 248, 24, '#1b4f41', '#48b896', 1.8);
  drawMeasuredCrispText(ctx, `REMEMBERS ${count} THINGS YOU DID`, x + 236 + (w - 248) * 0.5, y + 24, w - 260, 12, '#d8fff0', 'center');

  paintParchmentBubbleLines(ctx, text, x + 96, y + 52, w - 108);
  ctx.restore();
}

export function renderSceneWitnessTags(ctx, state, actorPositions = []) {
  for (const pos of actorPositions) {
    const cue = formatDiegeticWitnessCue(state, pos.actorId);
    if (!cue) continue;
    const sentiment = state.witnessLog?.[pos.actorId]?.sentiment || 0;
    renderDiegeticWitnessCue(ctx, pos.x, pos.y, cue, sentiment);
  }
}

export function formatWitnessLedgerSummaryLine(state, actorId) {
  const rows = summarizeVillageMemoryRows(state, 5);
  const match = rows.find((r) => r.actorId === actorId);
  return match ? match.formatted : `${String(actorId).toUpperCase()} · NO RECORD`;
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

import { formatDiegeticWitnessCue, summarizeVillageMemoryRows } from '../core/npc-witness-memory.js';
import { drawMeasuredCrispText, paintDockFramePanel, paintWarmParchmentCard } from '../hud/dock-memory-satchel-ui.js';