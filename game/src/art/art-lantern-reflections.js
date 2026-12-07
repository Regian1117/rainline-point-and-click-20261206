export function paintLanternWaterReflections(ctx, lights = [], floorY = 368, seed = 17, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (const light of lights) {
    const lx = Number.isFinite(light.x) ? light.x : 214;
    const ly = Number.isFinite(light.y) ? light.y : floorY + 34;
    const radius = Number.isFinite(light.radius) ? light.radius : 120;
    const color = light.color || '#ffbe55';
    const alpha = Number.isFinite(light.alpha) ? light.alpha : 0.24;

    paintRadialLanternBloom(ctx, lx, ly, radius, color, alpha);
    for (let band = 0; band < 5; band += 1) {
      const rippleW = (32 - band * 4) + pullDeterministicFloat(rng) * 18;
      const offsetX = Math.sin(t * 2.8 + band * 1.4) * 5;
      const bandY = Math.max(floorY, ly - 10 + band * 11);
      ctx.fillStyle = `rgba(255, 224, 146, ${(alpha * (0.68 - band * 0.1)).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(lx + offsetX, bandY, rippleW, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function paintEmeraldStoneGlowPool(ctx, x, y, glowStrength = 0.85, t = 0) {
  const pulse = 0.88 + Math.sin(t * 2.6) * 0.1;
  const alpha = Math.max(0.1, Math.min(0.85, glowStrength * 0.42 * pulse));
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 8, x, y, 118);
  grad.addColorStop(0, `rgba(92, 250, 198, ${alpha.toFixed(2)})`);
  grad.addColorStop(0.55, `rgba(52, 206, 162, ${(alpha * 0.45).toFixed(2)})`);
  grad.addColorStop(1, 'rgba(40, 180, 140, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, 118, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintDawnHorizonSunReflections(ctx, sunX = 532, waterTop = 250, waterBottom = 420, t = 0) {
  ctx.save();
  paintRadialLanternBloom(ctx, sunX, waterTop - 10, 230, '#ffd278', 0.48);

  const count = 9;
  for (let i = 0; i < count; i += 1) {
    const frac = i / count;
    const py = waterTop + 14 + frac * (waterBottom - waterTop - 30);
    const halfW = 16 + frac * 74 + Math.sin(t * 2.1 + i) * 6;
    const alpha = Math.max(0.08, 0.36 - frac * 0.25);
    ctx.fillStyle = `rgba(255, 224, 152, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(sunX + Math.sin(t * 1.6 + i) * 4, py, halfW, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintShimmeringEavesDripHighlights(ctx, startX, endX, startY, endY, t = 0) {
  ctx.save();
  for (let i = 0; i < 8; i += 1) {
    const frac = (i + 0.5) / 8;
    const dx = startX + (endX - startX) * frac;
    const dy = startY + (endY - startY) * frac;
    const dropOffset = ((t * 110 + i * 19) % 24);
    ctx.fillStyle = 'rgba(196, 242, 255, 0.72)';
    ctx.beginPath();
    ctx.ellipse(dx, dy + dropOffset, 1.8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

import { paintRadialLanternBloom } from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';
