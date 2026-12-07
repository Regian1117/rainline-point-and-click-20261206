export function paintCustomVerbCursor(ctx, cursorState = {}, t = 0) {
  const x = Number.isFinite(cursorState.pointerX) ? cursorState.pointerX : 554;
  const y = Number.isFinite(cursorState.pointerY) ? cursorState.pointerY : 168;
  const active = Boolean(cursorState.hoveredHotspot || cursorState.choiceIndex >= 0);

  ctx.save();
  ctx.translate(x, y);
  if (active) {
    const halo = ctx.createRadialGradient(13, 12, 2, 13, 12, 25);
    halo.addColorStop(0, `rgba(255, 212, 100, ${0.34 + Math.sin(t * 3.8) * 0.06})`);
    halo.addColorStop(1, 'rgba(255, 212, 100, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(13, 12, 25, 0, Math.PI * 2);
    ctx.fill();
  }

  const hookGrad = ctx.createLinearGradient(4, 1, 25, 28);
  hookGrad.addColorStop(0, '#fff0a9');
  hookGrad.addColorStop(0.48, '#eab342');
  hookGrad.addColorStop(1, '#a85b16');
  ctx.fillStyle = hookGrad;
  ctx.strokeStyle = '#1e140b';
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(9, -3, 21, 1, 18, 11);
  ctx.quadraticCurveTo(14, 4, 9, 7);
  ctx.quadraticCurveTo(9, 9, 12, 12);
  ctx.lineTo(29, 22);
  ctx.bezierCurveTo(34, 25, 29, 31, 24, 28);
  ctx.lineTo(8, 17);
  ctx.quadraticCurveTo(3, 13, 0, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#fff6cf';
  ctx.lineWidth = 1.55;
  ctx.beginPath();
  ctx.moveTo(3.6, 2.5);
  ctx.quadraticCurveTo(5, 10, 10, 14);
  ctx.lineTo(25, 24);
  ctx.stroke();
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
