export function paintCedarEavesArchitecture(ctx, eavesConfig = {}, lanternGlow = 0.85, t = 0) {
  const pivotX = eavesConfig.pivotX || 558;
  const edgeX = eavesConfig.edgeX || 356;
  const edgeY = eavesConfig.edgeY || 212;

  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: 32, w: 380, h: 332 },
    ['#2c1b11', '#4a2c19', '#25170f'],
    eavesConfig.seed || 5
  );

  paintShojiVaultDoorway(ctx, 30, 174, 96, 178, lanternGlow);

  ctx.save();
  const roofGrad = ctx.createLinearGradient(0, 32, 340, edgeY);
  roofGrad.addColorStop(0, '#4f301d');
  roofGrad.addColorStop(0.55, '#3a2214');
  roofGrad.addColorStop(1, '#22140c');
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.lineTo(pivotX, 32);
  ctx.lineTo(edgeX, edgeY);
  ctx.lineTo(0, 152);
  ctx.closePath();
  ctx.fill();

  // Cedar shingle row courses
  ctx.strokeStyle = 'rgba(22, 13, 8, 0.72)';
  ctx.lineWidth = 1.8;
  for (let row = 1; row <= 5; row += 1) {
    const frac = row / 6;
    const xRight = pivotX - (pivotX - edgeX) * frac;
    const yRight = 32 + (edgeY - 32) * frac;
    const yLeft = 32 + (152 - 32) * frac;
    ctx.beginPath();
    ctx.moveTo(0, yLeft);
    ctx.lineTo(xRight, yRight);
    ctx.stroke();
  }

  paintExposedTimberRafters(ctx, pivotX, edgeX, edgeY);

  strokeInkContourPath(
    ctx,
    [
      { x: 0, y: 152 },
      { x: edgeX, y: edgeY },
      { x: pivotX, y: 32 },
    ],
    '#170e09',
    3.2,
    false
  );

  paintHangingTeaLantern(ctx, 214, 166, lanternGlow, t);
  ctx.restore();
}

export function paintExposedTimberRafters(ctx, pivotX, edgeX, edgeY) {
  ctx.save();
  for (let i = 0; i < 6; i += 1) {
    const frac = (i + 0.5) / 6;
    const rx = edgeX * frac;
    const ry = 152 + (edgeY - 152) * frac;
    ctx.fillStyle = '#5d3920';
    ctx.fillRect(rx - 7, ry - 4, 14, 18);
    ctx.strokeStyle = '#1f120b';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(rx - 7, ry - 4, 14, 18);
  }

  // Main upright cedar pillar separating vault & tally wall
  ctx.fillStyle = '#3d2515';
  ctx.fillRect(156, 158, 22, 204);
  ctx.strokeStyle = '#1a0f09';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(156, 158, 22, 204);

  // Drip gutter lip catching monsoon rain
  ctx.fillStyle = '#6c7c66';
  ctx.beginPath();
  ctx.moveTo(edgeX - 8, edgeY - 2);
  ctx.lineTo(pivotX - 4, 34);
  ctx.lineTo(pivotX + 4, 38);
  ctx.lineTo(edgeX + 2, edgeY + 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function paintShojiVaultDoorway(ctx, x, y, w, h, glowStrength = 0.85) {
  ctx.save();
  const doorGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  doorGrad.addColorStop(0, '#ffd884');
  doorGrad.addColorStop(0.65, '#eb9f44');
  doorGrad.addColorStop(1, '#9e5c21');
  ctx.fillStyle = doorGrad;
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = '#3c2414';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x, y, w, h);
  for (let row = 1; row < 4; row += 1) {
    const ly = y + (h * row) / 4;
    ctx.beginPath();
    ctx.moveTo(x, ly);
    ctx.lineTo(x + w, ly);
    ctx.stroke();
  }
  paintRadialLanternBloom(ctx, x + w * 0.5, y + h * 0.45, 96, '#ffbd59', 0.34 * glowStrength);
  ctx.restore();
}

export function paintHangingTeaLantern(ctx, x, y, glow = 0.85, t = 0) {
  const sway = Math.sin(t * 1.9) * 2.5;
  const lx = x + sway;
  paintRadialLanternBloom(ctx, lx, y + 6, 180, '#ffbe55', 0.46 * glow);

  ctx.save();
  ctx.strokeStyle = '#1d140e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x, y - 34);
  ctx.lineTo(lx, y - 16);
  ctx.stroke();

  const bodyGrad = ctx.createRadialGradient(lx - 4, y - 4, 3, lx, y, 22);
  bodyGrad.addColorStop(0, '#fff4c4');
  bodyGrad.addColorStop(0.6, '#ffba49');
  bodyGrad.addColorStop(1, '#cf6b1e');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(lx, y, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#241810';
  ctx.fillRect(lx - 10, y - 24, 20, 5);
  ctx.fillRect(lx - 9, y + 19, 18, 5);
  ctx.restore();
}

import {
  paintWatercolorWashLayer,
  strokeInkContourPath,
  paintRadialLanternBloom,
} from '../visual/watercolor-brush-engine.js';
