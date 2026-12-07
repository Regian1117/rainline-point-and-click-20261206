export function paintCustomVerbCursor(ctx, cursorState = {}, t = 0) {
  const x = Number.isFinite(cursorState.pointerX) ? cursorState.pointerX : 562;
  const y = Number.isFinite(cursorState.pointerY) ? cursorState.pointerY : 168;
  const active = Boolean(cursorState.hoveredHotspot || cursorState.choiceIndex >= 0);
  const pulse = 1 + Math.sin(t * 3.8) * 0.04;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  // Outer brass-jade verb halo (>= 38px total width)
  ctx.beginPath();
  ctx.arc(18, 18, 21, 0, Math.PI * 2);
  ctx.fillStyle = active ? 'rgba(246, 198, 76, 0.28)' : 'rgba(102, 224, 192, 0.16)';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = active ? '#ffe07d' : '#7ae8ca';
  ctx.stroke();

  // Ornate brass sluice-hook pointer silhouette (36px wide)
  const hookGrad = ctx.createLinearGradient(0, 0, 34, 28);
  hookGrad.addColorStop(0, '#ffe48c');
  hookGrad.addColorStop(1, '#d9982b');
  ctx.fillStyle = hookGrad;
  ctx.strokeStyle = '#17120d';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(14, 30);
  ctx.lineTo(20, 21);
  ctx.lineTo(32, 27);
  ctx.lineTo(36, 20);
  ctx.lineTo(24, 13);
  ctx.lineTo(30, 7);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Compact equipped satchel jewel or verb dot
  const badgeColor = cursorState.badgeColor || '#7ee5c6';
  ctx.beginPath();
  ctx.arc(30, 31, 8.5, 0, Math.PI * 2);
  ctx.fillStyle = badgeColor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#12151a';
  ctx.stroke();

  // Tiny crisp verb letter inside jewel (no NOW:/LATER: callouts)
  const glyph = VERB_GLYPHS[cursorState.verbKind] || '·';
  ctx.fillStyle = '#111519';
  ctx.font = '700 10px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 30, 31.5);
  ctx.restore();
}

export function paintTargetCornerBrackets(ctx, spot, isHovered = false, t = 0) {
  if (!spot) return;
  const hw = (spot.boxW || 80) * 0.5;
  const hh = (spot.boxH || 60) * 0.5;
  const pulse = 0.72 + Math.sin(t * 3.2) * 0.18;

  ctx.save();
  ctx.strokeStyle = isHovered ? '#ffe284' : `rgba(116, 240, 204, ${pulse.toFixed(2)})`;
  ctx.lineWidth = isHovered ? 3.2 : 2.2;
  drawBracketCorner(ctx, spot.x - hw, spot.y - hh, 11, 1, 1);
  drawBracketCorner(ctx, spot.x + hw, spot.y - hh, 11, -1, 1);
  drawBracketCorner(ctx, spot.x - hw, spot.y + hh, 11, 1, -1);
  drawBracketCorner(ctx, spot.x + hw, spot.y + hh, 11, -1, -1);
  ctx.restore();
}

function drawBracketCorner(ctx, x, y, len, sx, sy) {
  ctx.beginPath();
  ctx.moveTo(x + len * sx, y);
  ctx.lineTo(x, y);
  ctx.lineTo(x, y + len * sy);
  ctx.stroke();
}

const VERB_GLYPHS = {
  LOOK: 'L',
  USE: 'U',
  USE_ITEM: 'U',
  TALK: 'T',
  VERDICT: 'V',
  REPLY: 'R',
  WALK: 'W',
  WALK_EQUIPPED: 'W',
};
