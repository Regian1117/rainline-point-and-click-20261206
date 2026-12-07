export function paintMonsoonRainAtmosphere(ctx, rainConfig = {}, seed = 1, t = 0) {
  const slope = Number.isFinite(rainConfig.eavesSlope) ? rainConfig.eavesSlope : 0.56;
  const pivotX = Number.isFinite(rainConfig.pivotX) ? rainConfig.pivotX : 334;
  const density = Number.isFinite(rainConfig.streakCount) ? rainConfig.streakCount : 112;

  paintRainlineBoundaryMist(ctx, slope, pivotX, t);
  paintDiagonalRainStreaks(ctx, slope, pivotX, density, seed, t);
}

export function paintDiagonalRainStreaks(
  ctx,
  eavesSlope = 0.56,
  pivotX = 334,
  streakCount = 112,
  seed = 1,
  t = 0
) {
  const rng = createDeterministicRng(seed + 103);
  const drift = (t * 290) % 472;

  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < streakCount; i += 1) {
    const baseY = 34 + pullDeterministicFloat(rng) * 468;
    const y = ((baseY + drift - 32) % 472) + 32;
    const boundX = computeEavesBoundaryAtY(y, eavesSlope, pivotX);
    const span = Math.max(40, 1024 - boundX);
    const x = boundX + pullDeterministicFloat(rng) * span;
    const len = 18 + pullDeterministicFloat(rng) * 20;
    const alpha = 0.22 + pullDeterministicFloat(rng) * 0.26;

    ctx.strokeStyle = i % 4 === 0
      ? `rgba(218, 246, 255, ${(alpha + 0.12).toFixed(2)})`
      : `rgba(176, 218, 238, ${alpha.toFixed(2)})`;
    ctx.lineWidth = i % 5 === 0 ? 2.0 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.28, y + len);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintRainlineBoundaryMist(ctx, eavesSlope = 0.56, pivotX = 334, t = 0) {
  const startX = computeEavesBoundaryAtY(32, eavesSlope, pivotX);
  const endX = computeEavesBoundaryAtY(504, eavesSlope, pivotX);

  ctx.save();
  const mistGrad = ctx.createLinearGradient(startX - 24, 32, endX + 36, 504);
  mistGrad.addColorStop(0, 'rgba(195, 236, 248, 0.12)');
  mistGrad.addColorStop(0.5, 'rgba(175, 224, 242, 0.22)');
  mistGrad.addColorStop(1, 'rgba(130, 205, 232, 0.08)');
  ctx.strokeStyle = mistGrad;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(startX, 32);
  ctx.lineTo(endX, 504);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(205, 244, 255, 0.78)';
  ctx.lineWidth = 2.2;
  ctx.setLineDash([8, 8]);
  ctx.lineDashOffset = -(t * 36) % 16;
  ctx.beginPath();
  ctx.moveTo(startX, 32);
  ctx.lineTo(endX, 504);
  ctx.stroke();
  ctx.restore();
}

export function paintSurfacePuddleRipples(ctx, ripples = []) {
  ctx.save();
  for (const r of ripples) {
    const progress = Math.max(0, Math.min(1, r.age / (r.maxAge || 1.2)));
    const radius = 12 + progress * 48 * (r.strength || 1);
    const alpha = Math.max(0, (1 - progress) * 0.82);

    ctx.strokeStyle = `rgba(182, 240, 252, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, radius, radius * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();

    if (progress < 0.65) {
      ctx.strokeStyle = `rgba(255, 238, 198, ${(alpha * 0.55).toFixed(2)})`;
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
