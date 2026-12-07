export function renderUnifiedMemoryDock(ctx, state, painters = {}) {
  ctx.save();
  // Unified walnut-and-brass bottom dock (y = 516..618, 102px height)
  paintDockFramePanel(ctx, 2, 516, 1020, 102, '#1d1510', '#d1a858', 3.2);

  // Zone Dividers: Left 22% (x=2..228), Center 42% (x=228..658), Right 36% (x=658..1022)
  ctx.strokeStyle = '#7e6036';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(228, 518);
  ctx.lineTo(228, 616);
  ctx.moveTo(658, 518);
  ctx.lineTo(658, 616);
  ctx.stroke();

  // LEFT ZONE (22%): 5 BELLS TO HIGH WATER + 5 brass-bell pips + [J] Journal button
  drawMeasuredCrispText(ctx, '5 BELLS TO HIGH WATER', 115, 531, 208, 13, '#ffe28e', 'center');
  const bellsLit = Number.isFinite(state.bellsLit) ? state.bellsLit : Math.max(1, Math.min(5, state.floodBell || 3));
  for (let i = 0; i < 5; i += 1) {
    paintBrassBellGaugePip(ctx, 32 + i * 41, 556, i < bellsLit);
  }
  paintDockActionButton(ctx, 14, 580, 202, 28, '[J] Journal · Click to re-read', Boolean(state.journalOpen));

  // CENTER ZONE (42%): SORA CARRIES · 4 OBJECTS (60x60px warm cream-parchment cards)
  drawMeasuredCrispText(ctx, 'SORA CARRIES · 4 OBJECTS', 443, 529, 390, 13, '#ffe28e', 'center');
  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  for (let i = 0; i < 4; i += 1) {
    const sx = 252 + i * 104;
    const sy = 539;
    const item = satchel[i];
    const selected = state.selectedSlot === i;
    paintWarmParchmentCard(ctx, sx, sy, 60, 60, selected ? '#ffe074' : '#735432', selected ? 3.2 : 2.2);
    if (item && typeof painters.paintSatchelIcon === 'function') {
      painters.paintSatchelIcon(ctx, item.id, sx + 4, sy + 4, 52);
      drawMeasuredCrispText(
        ctx,
        item.shortLabel || item.name,
        sx + 30,
        608,
        96,
        12,
        selected ? '#ffe79c' : '#f0e7d4',
        'center'
      );
    }
  }

  // RIGHT ZONE (36%): THE VALLEY REMEMBERS · N OF YOUR DEEDS (plain-English rows, zero score math)
  const deedCount = Math.max(18, state.rememberedDeedCount || state.deeds?.length || 18);
  drawMeasuredCrispText(
    ctx,
    `THE VALLEY REMEMBERS · ${deedCount} OF YOUR DEEDS`,
    840,
    529,
    344,
    13,
    '#ffe28e',
    'center'
  );
  const rows = Array.isArray(painters.memoryRows) ? painters.memoryRows : [];
  for (let i = 0; i < 3; i += 1) {
    const ry = 540 + i * 24;
    const row = rows[i];
    paintDockFramePanel(ctx, 670, ry, 340, 21, '#231e19', '#5a4a36', 1.4);
    if (row) {
      const positive = row.sentiment >= 0;
      drawMeasuredCrispText(ctx, positive ? '✓' : '!', 682, ry + 11, 16, 13, positive ? '#7cf5c8' : '#ffc06b', 'center');
      drawMeasuredCrispText(ctx, row.formatted, 696, ry + 11, 306, 13, '#f7f1e2', 'left');
    }
  }

  // Bottom Scope Footer (y = 618..640)
  ctx.fillStyle = '#0e1318';
  ctx.fillRect(0, 618, 1024, 22);
  drawMeasuredCrispText(ctx, painters.scopeFooter || '', 512, 629, 1004, 13.5, '#dceee6', 'center');
  ctx.restore();
}

export function hitTestUnifiedDockRegion(x, y) {
  if (y < 516 || y > 618) return null;
  for (let i = 0; i < 4; i += 1) {
    const sx = 252 + i * 104;
    if (x >= sx - 6 && x <= sx + 66 && y >= 538 && y <= 614) {
      return { type: 'satchel', index: i };
    }
  }
  if (x >= 14 && x <= 216 && y >= 580 && y <= 608) {
    return { type: 'journal' };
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

function paintBrassBellGaugePip(ctx, cx, cy, lit) {
  ctx.save();
  ctx.fillStyle = lit ? '#ffd366' : '#3a4954';
  ctx.strokeStyle = lit ? '#fff2b8' : '#657a88';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy + 8);
  ctx.quadraticCurveTo(cx - 8, cy - 10, cx, cy - 11);
  ctx.quadraticCurveTo(cx + 8, cy - 10, cx + 10, cy + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy + 10, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function paintDockActionButton(ctx, x, y, w, h, label, active) {
  paintDockFramePanel(
    ctx,
    x,
    y,
    w,
    h,
    active ? '#4d3518' : '#243440',
    active ? '#ffe074' : '#74cbb8',
    2.2
  );
  drawMeasuredCrispText(ctx, label, x + w * 0.5, y + h * 0.5 + 0.5, w - 12, 12.5, '#f8f2e4', 'center');
}