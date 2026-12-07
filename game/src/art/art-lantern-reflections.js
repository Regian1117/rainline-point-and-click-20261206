export function paintLanternWaterReflections(ctx, lights = [], floorY = 388, seed = 17, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (const light of lights) {
    const lx = Number.isFinite(light.x) ? light.x : 214;
    const ly = Number.isFinite(light.y) ? light.y : floorY + 34;
    const radius = Number.isFinite(light.radius) ? light.radius : 136;
    const color = light.color || '#ffc45e';
    const alpha = Number.isFinite(light.alpha) ? light.alpha : 0.34;

    paintRadialLanternBloom(ctx, lx, ly, radius, color, alpha);
    for (let band = 0; band < 5; band += 1) {
      const rippleW = (36 - band * 4) + pullDeterministicFloat(rng) * 18;
      const offsetX = Math.sin(t * 2.8 + band * 1.4) * 5;
      const bandY = Math.max(floorY, ly - 10 + band * 11);
      ctx.fillStyle = `rgba(255, 232, 164, ${(alpha * (0.72 - band * 0.1)).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(lx + offsetX, bandY, rippleW, 3.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function paintEmeraldStoneGlowPool(ctx, x, y, glowStrength = 0.85, t = 0) {
  const pulse = 0.9 + Math.sin(t * 2.6) * 0.08;
  const alpha = Math.max(0.14, Math.min(0.88, glowStrength * 0.46 * pulse));
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 8, x, y, 126);
  grad.addColorStop(0, `rgba(108, 255, 208, ${alpha.toFixed(2)})`);
  grad.addColorStop(0.55, `rgba(58, 214, 172, ${(alpha * 0.48).toFixed(2)})`);
  grad.addColorStop(1, 'rgba(40, 180, 140, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, 126, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintDawnHorizonSunReflections(ctx, sunX = 532, waterTop = 246, waterBottom = 384, t = 0) {
  ctx.save();
  // Luminous coral-gold sunrise disc above distant valley notch
  paintRadialLanternBloom(ctx, sunX, waterTop - 18, 260, '#ffd886', 0.62);
  ctx.fillStyle = 'rgba(255, 240, 188, 0.88)';
  ctx.beginPath();
  ctx.arc(sunX, waterTop - 22, 34, 0, Math.PI * 2);
  ctx.fill();

  const count = 10;
  for (let i = 0; i < count; i += 1) {
    const frac = i / count;
    const py = waterTop + 12 + frac * (waterBottom - waterTop - 22);
    const halfW = 20 + frac * 84 + Math.sin(t * 2.1 + i) * 6;
    const alpha = Math.max(0.12, 0.46 - frac * 0.28);
    ctx.fillStyle = i % 2 === 0
      ? `rgba(255, 230, 164, ${alpha.toFixed(2)})`
      : `rgba(255, 174, 134, ${(alpha * 0.85).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(sunX + Math.sin(t * 1.6 + i) * 4, py, halfW, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintShimmeringEavesDripHighlights(ctx, startX, endX, startY, endY, t = 0) {
  ctx.save();
  for (let i = 0; i < 9; i += 1) {
    const frac = (i + 0.5) / 9;
    const dx = startX + (endX - startX) * frac;
    const dy = startY + (endY - startY) * frac;
    const dropOffset = ((t * 110 + i * 19) % 24);
    ctx.fillStyle = 'rgba(206, 246, 255, 0.78)';
    ctx.beginPath();
    ctx.ellipse(dx, dy + dropOffset, 1.9, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

import { paintRadialLanternBloom } from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';