export function renderDiegeticWitnessCue(ctx, x, y, cueText, sentiment = 0) {
  if (!cueText) return;
  ctx.save();
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  const measured = Math.ceil(ctx.measureText(cueText).width);
  const w = Math.min(340, Math.max(160, measured + 26));
  const h = 30;
  const rx = Math.max(16, Math.min(1008 - w, x - w * 0.5));
  const ry = Math.max(40, Math.min(460, y));
  const borderColor = sentiment < 0 ? '#f7b267' : '#6af0c7';

  paintDockFramePanel(ctx, rx, ry, w, h, 'rgba(15, 19, 25, 0.92)', borderColor, 2.2);
  drawMeasuredCrispText(ctx, cueText, rx + w * 0.5, ry + 15.5, w - 18, 14, '#f8f6ee', 'center');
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

import { formatDiegeticWitnessCue, summarizeVillageMemoryRows } from '../core/npc-witness-memory.js';
import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
