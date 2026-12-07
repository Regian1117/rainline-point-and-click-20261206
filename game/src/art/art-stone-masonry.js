export function paintMossyStoneMasonryWall(ctx, wallRect, washRatio = 0.75, seed = 11) {
  const x = wallRect?.x ?? 186;
  const y = wallRect?.y ?? 168;
  const w = wallRect?.w ?? 188;
  const h = wallRect?.h ?? 188;

  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#4a3d36', '#3a3433', '#272a2e'], seed);

  ctx.save();
  const rng = createDeterministicRng(seed);
  ctx.strokeStyle = '#1b1715';
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row += 1) {
    const sy = y + row * (h / 5);
    ctx.beginPath();
    ctx.moveTo(x, sy);
    ctx.lineTo(x + w, sy);
    ctx.stroke();
    const offset = row % 2 === 0 ? 28 : 54;
    for (let sx = x + offset; sx < x + w - 12; sx += 58) {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + h / 5);
      ctx.stroke();
    }
  }

  for (let m = 0; m < 4; m += 1) {
    const mx = x + 18 + pullDeterministicFloat(rng) * (w - 36);
    const my = y + 18 + pullDeterministicFloat(rng) * (h - 36);
    paintGouacheDabCluster(ctx, mx, my, 18, 9, '#3a6b54', 4, seed + m * 5);
  }

  ctx.strokeStyle = '#201813';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  paintChalkVersusCarvedLedger(ctx, x + 10, y + 18, w - 20, h - 32, washRatio);
  ctx.restore();
}

export function paintChalkVersusCarvedLedger(ctx, x, y, w, h, washRatio = 0.75) {
  const exposure = computeStoneContractExposure(0.68, washRatio, washRatio >= 0.85);
  ctx.save();

  // Dry chalk overlay on left eaves-protected side
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = `rgba(246, 241, 228, ${exposure.chalkOpacity.toFixed(2)})`;
  ctx.fillText('CHALK: 4 MON', x + 4, y + 20, w - 8);
  ctx.fillText('KAZU CLAIM', x + 4, y + 42, w - 8);

  // Dripping dissolved chalk streaks where rain strikes
  ctx.strokeStyle = `rgba(220, 232, 236, ${(exposure.chalkOpacity * 0.65).toFixed(2)})`;
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const dx = x + 22 + i * 32;
    ctx.beginPath();
    ctx.moveTo(dx, y + 24);
    ctx.lineTo(dx + 4, y + 64);
    ctx.stroke();
  }

  // Luminous emerald-carved real stone contract revealed beneath
  ctx.fillStyle = `rgba(74, 245, 190, ${exposure.emeraldGlow.toFixed(2)})`;
  ctx.font = '700 16px "Segoe UI", Arial, sans-serif';
  ctx.fillText('CARVED: 12 SILVER', x + 4, y + h - 42, w - 8);
  ctx.fillText('MILL GUILD DEED', x + 4, y + h - 18, w - 8);
  ctx.restore();
}

export function paintWetSlateFlagstones(ctx, yTop = 352, yBottom = 504, seed = 21) {
  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: yTop, w: 1024, h: yBottom - yTop },
    ['#543721', '#38434d', '#243747'],
    seed
  );

  ctx.save();
  ctx.strokeStyle = 'rgba(18, 22, 28, 0.52)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = yTop + 26 + row * 32;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    const shift = row % 2 === 0 ? 48 : 96;
    for (let x = shift; x < 1024; x += 126) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 16, y + 32);
      ctx.stroke();
    }
  }

  // Specular wet sheen puddles reflecting lantern & storm light
  const puddleGrad = ctx.createRadialGradient(730, 424, 18, 730, 424, 155);
  puddleGrad.addColorStop(0, 'rgba(154, 224, 242, 0.28)');
  puddleGrad.addColorStop(1, 'rgba(154, 224, 242, 0)');
  ctx.fillStyle = puddleGrad;
  ctx.beginPath();
  ctx.ellipse(730, 424, 155, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintStoneBridgeArchway(ctx, x, y, w, h, seed = 31) {
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#3c4b4a', '#293536', '#1e2729'], seed);
  ctx.save();
  ctx.fillStyle = '#1b1715';
  ctx.beginPath();
  ctx.moveTo(x + 24, y + h);
  ctx.lineTo(x + 24, y + 54);
  ctx.arc(x + w * 0.5, y + 54, w * 0.5 - 24, Math.PI, 0);
  ctx.lineTo(x + w - 24, y + h);
  ctx.closePath();
  ctx.fill();

  strokeInkContourPath(
    ctx,
    [
      { x, y: y + h },
      { x, y },
      { x: x + w, y },
      { x: x + w, y: y + h },
    ],
    '#151c1d',
    2.6,
    false
  );
  paintGouacheDabCluster(ctx, x + 22, y + 20, 20, 10, '#3e735a', 5, seed);
  ctx.restore();
}

import {
  paintWatercolorWashLayer,
  paintGouacheDabCluster,
  strokeInkContourPath,
} from '../visual/watercolor-brush-engine.js';
import {
  createDeterministicRng,
  pullDeterministicFloat,
  computeStoneContractExposure,
} from '../core/rainline-wash-engine.js';
