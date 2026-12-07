export function paintMonsoonRainAtmosphere(ctx, rainConfig = {}, seed = 1, t = 0) {
  const slope = Number.isFinite(rainConfig.eavesSlope) ? rainConfig.eavesSlope : 0.14;
  const pivotX = Number.isFinite(rainConfig.pivotX) ? rainConfig.pivotX : 448;
  const density = Number.isFinite(rainConfig.streakCount) ? rainConfig.streakCount : 120;

  paintRainlineBoundaryMist(ctx, slope, pivotX, t);
  paintDiagonalRainStreaks(ctx, slope, pivotX, density, seed, t);
}

export function paintDiagonalRainStreaks(
  ctx,
  eavesSlope = 0.14,
  pivotX = 448,
  streakCount = 120,
  seed = 1,
  t = 0
) {
  const rng = createDeterministicRng(seed + 103);
  const drift = (t * 290) % 484;

  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < streakCount; i += 1) {
    const baseY = 34 + pullDeterministicFloat(rng) * 478;
    const y = ((baseY + drift - 32) % 484) + 32;
    const boundX = computeEavesBoundaryAtY(y, eavesSlope, pivotX);
    const span = Math.max(40, 1024 - boundX);
    const x = boundX + pullDeterministicFloat(rng) * span;
    const len = 20 + pullDeterministicFloat(rng) * 24;
    const alpha = 0.24 + pullDeterministicFloat(rng) * 0.28;

    ctx.strokeStyle = i % 3 === 0
      ? `rgba(222, 246, 255, ${(alpha + 0.14).toFixed(2)})`
      : `rgba(174, 218, 240, ${alpha.toFixed(2)})`;
    ctx.lineWidth = i % 5 === 0 ? 2.1 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.26, y + len);
    ctx.stroke();

    if (y > 395 && i % 6 === 0) {
      ctx.strokeStyle = 'rgba(220, 246, 255, 0.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(x - 4, y + 6, 7, 2.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function paintRainlineBoundaryMist(ctx, eavesSlope = 0.14, pivotX = 448, t = 0) {
  const startX = computeEavesBoundaryAtY(176, eavesSlope, pivotX);
  const endX = computeEavesBoundaryAtY(512, eavesSlope, pivotX);
  const drift = Math.sin(t * 1.4) * 3;

  ctx.save();
  // Organic soft rain-curtain mist falling from roof drip-edge (zero CAD dashed line)
  const mistGrad = ctx.createLinearGradient(startX - 14, 176, endX + 34, 512);
  mistGrad.addColorStop(0, 'rgba(216, 242, 252, 0.24)');
  mistGrad.addColorStop(0.55, 'rgba(186, 228, 244, 0.16)');
  mistGrad.addColorStop(1, 'rgba(148, 212, 236, 0.04)');
  ctx.strokeStyle = mistGrad;
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(startX + drift, 184);
  ctx.quadraticCurveTo(startX - 8, 340, endX - 16, 512);
  ctx.stroke();
  ctx.restore();
}

export function paintSurfacePuddleRipples(ctx, ripples = []) {
  ctx.save();
  for (const r of ripples) {
    const progress = Math.max(0, Math.min(1, r.age / (r.maxAge || 1.2)));
    const radius = 12 + progress * 48 * (r.strength || 1);
    const alpha = Math.max(0, (1 - progress) * 0.84);

    ctx.strokeStyle = `rgba(196, 244, 255, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, radius, radius * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (progress < 0.65) {
      ctx.strokeStyle = `rgba(255, 242, 206, ${(alpha * 0.58).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, radius * 0.58, radius * 0.2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

import {
  computeEavesBoundaryAtY,
  createDeterministicRng,
  pullDeterministicFloat,
} from '../core/rainline-wash-engine.js';