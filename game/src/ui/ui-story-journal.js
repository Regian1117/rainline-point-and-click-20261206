export function renderStoryJournalModal(ctx, state, journalData = {}) {
  if (!state.journalOpen) return;
  ctx.save();
  paintDockFramePanel(ctx, 118, 62, 788, 412, 'rgba(12, 16, 22, 0.95)', '#f3c556', 3.4);

  drawMeasuredCrispText(
    ctx,
    'INSPECTOR SORA — VALLEY DEEDS & WITNESS LEDGER',
    512,
    92,
    740,
    21,
    '#ffe08a',
    'center'
  );

  const lines = compileJournalDisplayLines(state, journalData);
  for (let i = 0; i < lines.length; i += 1) {
    const rowY = 136 + i * 36;
    const isWitness = lines[i].startsWith('WITNESS');
    const color = isWitness ? '#90f2d2' : '#f4eee0';
    drawMeasuredCrispText(ctx, `• ${lines[i]}`, 154, rowY, 718, 16, color, 'left');
  }

  drawMeasuredCrispText(
    ctx,
    'Press [J] or click anywhere to return to the rainline scene',
    512,
    444,
    720,
    15,
    '#87ebd0',
    'center'
  );
  ctx.restore();
}

export function compileJournalDisplayLines(state, journalData = {}) {
  const out = [];
  const deeds = Array.isArray(state.deeds) ? state.deeds : [];
  for (const d of deeds.slice(0, 4)) {
    out.push(`DEED [Bell ${d.bell || 5}]: ${d.summary}`);
  }

  const witnessRows = summarizeVillageMemoryRows(state, 3);
  for (const w of witnessRows) {
    out.push(`WITNESS: ${w.formatted}`);
  }

  const extra = Array.isArray(journalData.clues) ? journalData.clues : [];
  for (const c of extra.slice(0, 2)) {
    out.push(`STORY CLUE: ${c}`);
  }
  return out.slice(0, 8);
}

import { summarizeVillageMemoryRows } from '../core/npc-witness-memory.js';
import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
