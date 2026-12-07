export function renderUnifiedMemoryDock(ctx, state, painters = {}) {
  ctx.save();
  paintDockFramePanel(ctx, 2, 516, 1020, 102, '#1c1510', '#d1a858', 3);

  ctx.strokeStyle = '#7e6036';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(416, 518);
  ctx.lineTo(416, 616);
  ctx.moveTo(654, 518);
  ctx.lineTo(654, 616);
  ctx.stroke();

  const portraitId = state.dialogue?.portrait || 'rin';
  if (typeof painters.paintPortrait === 'function') {
    painters.paintPortrait(ctx, portraitId, 14, 532, 68, 68);
  }
  const speaker = String(state.dialogue?.speaker || '').toUpperCase();
  drawMeasuredCrispText(ctx, speaker, 92, 535, 126, 14, '#ffe28e');
  paintDockFramePanel(ctx, 224, 524, 182, 22, '#19483b', '#56d4ae', 1.8, 11);
  drawMeasuredCrispText(ctx, painters.deedBadgeText || 'REMEMBERS 18 DEEDS', 315, 535, 170, 11.5, '#e6fff5', 'center');
  paintDockDialogue(ctx, state.dialogue?.text || '');

  drawMeasuredCrispText(ctx, 'VILLAGE MEMORY', 535, 531, 218, 13, '#ffe28e', 'center');
  for (let i = 0; i < 3; i += 1) {
    const ry = 542 + i * 24;
    const row = painters.memoryRows?.[i];
    paintDockFramePanel(ctx, 426, ry, 218, 21, '#221d18', '#5c4b37', 1.4);
    if (row) {
      drawMeasuredCrispText(ctx, row.ledgerLine || row.formatted, 434, ry + 11, 202, 12,
        row.sentiment >= 0 ? '#86f5ce' : '#ffa594');
    }
  }

  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  for (let i = 0; i < 4; i += 1) {
    const sx = SATCHEL_X + i * SATCHEL_GAP;
    const item = satchel[i];
    const selected = state.selectedSlot === i;
    paintWarmParchmentCard(ctx, sx, 532, 52, 52, selected ? '#ffe074' : '#735432', selected ? 3 : 2);
    if (!item) continue;
    if (typeof painters.paintSatchelIcon === 'function') {
      painters.paintSatchelIcon(ctx, item.id, sx + 4, 536, 44);
    }
    drawMeasuredCrispText(ctx, item.shortLabel || item.name, sx + 26, 599, 60, 11.5,
      selected ? '#ffe074' : '#f5ecd8', 'center');
  }
  paintDockActionButton(ctx, 926, 532, 86, 32, '[J] Journal', Boolean(state.journalOpen));
  paintDockActionButton(ctx, 926, 570, 86, 32, '[H] Hints', Boolean(state.hintVisible));

  ctx.fillStyle = '#0d1318';
  ctx.fillRect(0, 618, 1024, 22);
  drawMeasuredCrispText(ctx, painters.scopeFooter || '', 512, 629, 1004, 13, '#e4efe9', 'center');
  ctx.restore();
}

export function hitTestUnifiedDockRegion(x, y) {
  if (y < 516 || y > 618) return null;
  if (x >= 926 && x <= 1012) {
    if (y >= 532 && y <= 564) return { type: 'journal' };
    if (y >= 570 && y <= 602) return { type: 'hint' };
  }
  if (y >= 530 && y <= 610) {
    for (let i = 0; i < 4; i += 1) {
      const sx = SATCHEL_X + i * SATCHEL_GAP;
      if (x >= sx - 4 && x <= sx + 56) return { type: 'satchel', index: i };
    }
  }
  return null;
}

export function paintWarmParchmentCard(ctx, x, y, w, h, borderColor = '#5b391e', lineWidth = 2.6) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, '#fcf4df');
  grad.addColorStop(1, '#ecd6ab');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = lineWidth;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(130, 92, 42, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.restore();
}

export function drawMeasuredCrispText(ctx, text, x, y, maxWidth, baseSize, color, align = 'left') {
  ctx.save();
  let size = baseSize;
  ctx.font = `700 ${size}px "Segoe UI", Arial, sans-serif`;
  while (size > 11 && ctx.measureText(text).width > maxWidth) {
    size -= 1;
    ctx.font = `700 ${size}px "Segoe UI", Arial, sans-serif`;
  }
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y, maxWidth);
  ctx.restore();
}

export function paintDockFramePanel(ctx, x, y, w, h, fillColor, borderColor, lineWidth = 3, radius = 0) {
  ctx.fillStyle = fillColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = lineWidth;
  if (radius > 0) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);
  }
}

function paintDockDialogue(ctx, text) {
  const maxWidth = 314;
  ctx.font = '700 15.5px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f8f1e0';
  const lines = [];
  let line = '';
  for (const word of text.trim().split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
      if (lines.length === 3) break;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  for (let i = 0; i < Math.min(3, lines.length); i += 1) {
    let visible = lines[i];
    if (i === 2 && lines.length > 3) {
      const words = visible.split(' ');
      while (words.length > 1 && ctx.measureText(`${words.join(' ')}…`).width > maxWidth) words.pop();
      visible = `${words.join(' ')}…`;
    }
    ctx.fillText(visible, 92, 557 + i * 19, maxWidth);
  }
}

function paintDockActionButton(ctx, x, y, w, h, label, active) {
  paintDockFramePanel(
    ctx,
    x,
    y,
    w,
    h,
    active ? '#624122' : '#352319',
    active ? '#ffe074' : '#b78a4a',
    1.4,
    5
  );
  drawMeasuredCrispText(ctx, label, x + w * 0.5, y + h * 0.5 + 0.5, w - 12, 12.5, '#f8f2e4', 'center');
}

const SATCHEL_X = 666;
const SATCHEL_GAP = 64;
