export function renderUnifiedMemoryDock(ctx, state, painters = {}) {
  ctx.save();
  // Unified lacquer-bordered bottom dock (y = 504..616 = 17.5% <= 18% viewport height)
  paintDockFramePanel(ctx, 2, 504, 1020, 112, '#14110f', '#c9a154', 3.5);

  // Zone Dividers: Left 44% (x=2..452), Center 22% (x=452..676), Right 34% (x=676..1022)
  ctx.strokeStyle = '#755b33';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(452, 506);
  ctx.lineTo(452, 614);
  ctx.moveTo(676, 506);
  ctx.lineTo(676, 614);
  ctx.stroke();

  // LEFT ZONE (44%): Hand-painted portrait + nameplate + REMEMBERS N DEEDS + 21px sans-serif dialogue
  const portraitId = state.dialogue?.portrait || 'rin';
  if (typeof painters.paintPortrait === 'function') {
    painters.paintPortrait(ctx, portraitId, 12, 514, 78, 92);
  }
  const speaker = String(state.dialogue?.speaker || 'CLERK RIN').toUpperCase();
  drawMeasuredCrispText(ctx, speaker, 100, 526, 174, 17, '#ffd773', 'left');

  const deedPill = painters.deedBadgeText || `REMEMBERS ${Math.max(3, state.deeds?.length || 3)} DEEDS`;
  paintDockFramePanel(ctx, 278, 513, 166, 26, '#17332f', '#54d9b2', 2);
  drawMeasuredCrispText(ctx, deedPill, 361, 526, 154, 13, '#94fae0', 'center');

  paintDockDialogueLines(ctx, state.dialogue?.text || '', 100, 556, 342);

  // CENTER ZONE (22%): VILLAGE MEMORY 3-row SAW/HEARD sentiment ledger
  drawMeasuredCrispText(ctx, 'VILLAGE MEMORY', 564, 521, 208, 14, '#f7cf72', 'center');
  const rows = Array.isArray(painters.memoryRows) ? painters.memoryRows : [];
  for (let i = 0; i < 3; i += 1) {
    const ry = 537 + i * 24;
    const row = rows[i];
    paintDockFramePanel(ctx, 462, ry, 204, 21, '#1a2028', '#3c4c5c', 1.4);
    if (row) {
      const color = row.sentiment >= 0 ? '#90f2d2' : '#ffad94';
      drawMeasuredCrispText(ctx, row.formatted, 469, ry + 11, 190, 12, color, 'left');
    }
  }

  // RIGHT ZONE (34%): Four 56x56px satchel slots + concise 2-word labels + [J]/[H] buttons
  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  for (let i = 0; i < 4; i += 1) {
    const sx = 686 + i * 62;
    const sy = 515;
    const item = satchel[i];
    const selected = state.selectedSlot === i;
    paintDockFramePanel(
      ctx,
      sx,
      sy,
      56,
      56,
      selected ? '#2e2416' : '#1b1d22',
      selected ? '#ffd86b' : '#735e3c',
      selected ? 3.2 : 2.2
    );
    if (item && typeof painters.paintSatchelIcon === 'function') {
      painters.paintSatchelIcon(ctx, item.id, sx + 3, sy + 3, 50);
      drawMeasuredCrispText(
        ctx,
        item.shortLabel || item.name,
        sx + 28,
        586,
        58,
        11,
        selected ? '#ffe69c' : '#d5d8de',
        'center'
      );
    }
  }

  paintDockActionButton(ctx, 938, 515, 76, 42, '[J] Journal', Boolean(state.journalOpen));
  paintDockActionButton(ctx, 938, 564, 76, 42, '[H] Hints', false);

  // Bottom Scope Footer (y = 616..640)
  ctx.fillStyle = '#0b1015';
  ctx.fillRect(0, 616, 1024, 24);
  const scopeText = painters.scopeFooter || '';
  drawMeasuredCrispText(ctx, scopeText, 512, 628, 1004, 15, '#d5e8e1', 'center');
  ctx.restore();
}

export function hitTestUnifiedDockRegion(x, y) {
  if (y < 504 || y > 616) return null;
  for (let i = 0; i < 4; i += 1) {
    const sx = 686 + i * 62;
    if (x >= sx && x <= sx + 56 && y >= 514 && y <= 596) {
      return { type: 'satchel', index: i };
    }
  }
  if (x >= 938 && x <= 1014 && y >= 515 && y <= 557) {
    return { type: 'journal' };
  }
  if (x >= 938 && x <= 1014 && y >= 564 && y <= 606) {
    return { type: 'hints' };
  }
  return null;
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
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function paintDockFramePanel(ctx, x, y, w, h, fillColor, borderColor, lineWidth = 3) {
  ctx.fillStyle = fillColor;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = lineWidth;
  ctx.strokeRect(x, y, w, h);
}

function paintDockDialogueLines(ctx, text, x, y, maxWidth) {
  ctx.save();
  ctx.font = '600 18px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#f8f2e2';
  ctx.textBaseline = 'middle';
  const words = String(text).split(' ');
  const lines = ['', '', ''];
  let idx = 0;
  for (const word of words) {
    const cand = lines[idx] ? `${lines[idx]} ${word}` : word;
    if (ctx.measureText(cand).width <= maxWidth) {
      lines[idx] = cand;
    } else if (idx < 2) {
      idx += 1;
      lines[idx] = word;
    }
  }
  for (let i = 0; i < 3; i += 1) {
    if (lines[i]) {
      ctx.fillText(lines[i], x, y + i * 22, maxWidth);
    }
  }
  ctx.restore();
}

function paintDockActionButton(ctx, x, y, w, h, label, active) {
  paintDockFramePanel(
    ctx,
    x,
    y,
    w,
    h,
    active ? '#3c2d19' : '#1b2833',
    active ? '#ffd86b' : '#6cb9aa',
    2.6
  );
  drawMeasuredCrispText(ctx, label, x + w * 0.5, y + h * 0.5, w - 10, 14, '#f7f4ea', 'center');
}
