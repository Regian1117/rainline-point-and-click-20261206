export function paintCustomVerbCursor(ctx, cursorState = {}, t = 0) {
  const x = Number.isFinite(cursorState.pointerX) ? cursorState.pointerX : 554;
  const y = Number.isFinite(cursorState.pointerY) ? cursorState.pointerY : 168;
  const active = Boolean(cursorState.hoveredHotspot || cursorState.choiceIndex >= 0);
  const pulse = 1 + Math.sin(t * 3.8) * 0.04;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  // Soft warm gold/jade aura halo (>= 38px)
  ctx.beginPath();
  ctx.arc(18, 18, 21, 0, Math.PI * 2);
  ctx.fillStyle = active ? 'rgba(255, 212, 92, 0.32)' : 'rgba(110, 232, 198, 0.2)';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = active ? '#ffe588' : '#80ecd0';
  ctx.stroke();

  // Hand-painted brass sluice-hook pointer with drop shadow
  ctx.fillStyle = 'rgba(18, 12, 8, 0.32)';
  ctx.beginPath();
  ctx.moveTo(2, 2);
  ctx.lineTo(16, 32);
  ctx.lineTo(22, 23);
  ctx.lineTo(34, 29);
  ctx.lineTo(38, 22);
  ctx.lineTo(26, 15);
  ctx.lineTo(32, 9);
  ctx.closePath();
  ctx.fill();

  const hookGrad = ctx.createLinearGradient(0, 0, 34, 28);
  hookGrad.addColorStop(0, '#ffeb99');
  hookGrad.addColorStop(0.55, '#f2ba48');
  hookGrad.addColorStop(1, '#c47b1c');
  ctx.fillStyle = hookGrad;
  ctx.strokeStyle = '#22160c';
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

  const badgeColor = cursorState.badgeColor || '#7ee5c6';
  ctx.beginPath();
  ctx.arc(30, 31, 8.5, 0, Math.PI * 2);
  ctx.fillStyle = badgeColor;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#181412';
  ctx.stroke();

  const glyph = VERB_GLYPHS[cursorState.verbKind] || '·';
  ctx.fillStyle = '#141519';
  ctx.font = '700 10px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, 30, 31.5);
  ctx.restore();
}

export function paintTargetCornerBrackets(ctx, spot, isHovered = false, t = 0) {
  // Zero static [ ] brackets on unselected hotspots; only soft radial glow on hover
  if (!spot || !isHovered) return;
  const rx = Math.max(26, Math.min(72, (spot.boxW || 80) * 0.48));
  const ry = Math.max(22, Math.min(58, (spot.boxH || 60) * 0.44));
  const pulse = 0.28 + Math.sin(t * 3.2) * 0.08;

  ctx.save();
  const glow = ctx.createRadialGradient(spot.x, spot.y, 6, spot.x, spot.y, Math.max(rx, ry));
  glow.addColorStop(0, `rgba(255, 224, 122, ${pulse.toFixed(2)})`);
  glow.addColorStop(1, 'rgba(255, 224, 122, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.ellipse(spot.x, spot.y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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