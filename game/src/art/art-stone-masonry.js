export function paintMossyStoneMasonryWall(ctx, wallRect, washRatio = 0.82, seed = 11) {
  const x = wallRect?.x ?? 518;
  const y = wallRect?.y ?? 224;
  const w = wallRect?.w ?? 188;
  const h = wallRect?.h ?? 176;

  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#646662', '#525857', '#40484b'], seed);
  paintCutStoneBlocks(ctx, x, y, w, h, seed, true);

  ctx.save();
  const rng = createDeterministicRng(seed);
  for (let m = 0; m < 6; m += 1) {
    const mx = x + 16 + pullDeterministicFloat(rng) * (w - 32);
    const my = y + 14 + pullDeterministicFloat(rng) * (h - 28);
    paintGouacheDabCluster(ctx, mx, my, 18, 8, '#4c8664', 4, seed + m * 5);
  }
  ctx.strokeStyle = '#241c17';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  paintChalkVersusCarvedLedger(ctx, x + 8, y + 10, w - 16, h - 18, washRatio);
  ctx.restore();
}

export function paintChalkVersusCarvedLedger(ctx, x, y, w, h, washRatio = 0.82) {
  const exposure = computeStoneContractExposure(0.74, washRatio, washRatio >= 0.85);
  ctx.save();

  // Washed chalk claim visibly dissolving downward in rainwater
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = `rgba(250, 245, 232, ${Math.max(0.55, exposure.chalkOpacity + 0.28).toFixed(2)})`;
  ctx.fillText('CHALK: 4 MON', x + 4, y + 16, w - 8);

  ctx.strokeStyle = 'rgba(232, 244, 246, 0.72)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i += 1) {
    const dx = x + 14 + i * 26;
    ctx.beginPath();
    ctx.moveTo(dx, y + 20);
    ctx.lineTo(dx + 3, y + 58);
    ctx.stroke();
  }

  // Luminous carved emerald guild share revealed beneath
  ctx.fillStyle = 'rgba(18, 38, 36, 0.78)';
  ctx.fillRect(x, y + 54, w, 48);
  ctx.strokeStyle = '#5ef4c4';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x, y + 54, w, 48);
  ctx.fillStyle = `rgba(116, 255, 210, ${Math.max(0.9, exposure.emeraldGlow).toFixed(2)})`;
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText('CARVED: 12 SILVER', x + 6, y + 74, w - 12);
  ctx.font = '700 13px "Segoe UI", Arial, sans-serif';
  ctx.fillText('MILL SHARE', x + 6, y + 94, w - 12);

  // Concise diegetic bell-cliff marks carved at lower stone band
  ctx.fillStyle = 'rgba(22, 28, 34, 0.82)';
  ctx.fillRect(x, y + h - 50, w, 48);
  ctx.fillStyle = '#f2e6c8';
  ctx.font = '700 11px "Segoe UI", Arial, sans-serif';
  ctx.fillText('BELL 1: Seal stall', x + 5, y + h - 35, w - 10);
  ctx.fillStyle = '#9ef5d8';
  ctx.fillText('BELL 3: Kazu claim washes', x + 5, y + h - 20, w - 10);
  ctx.fillStyle = '#ffd584';
  ctx.fillText('BELL 5: High water', x + 5, y + h - 6, w - 10);
  ctx.restore();
}

export function paintWetSlateFlagstones(ctx, yTop = 388, yBottom = 516, seed = 21, drySplitX = 456) {
  ctx.save();
  // Warm dry cedar wooden floorboards on left under roof overhang
  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: yTop, w: drySplitX, h: yBottom - yTop },
    ['#8d5e35', '#764c29', '#5e3b1f'],
    seed
  );
  ctx.strokeStyle = 'rgba(42, 24, 12, 0.48)';
  ctx.lineWidth = 1.8;
  for (let y = yTop + 18; y < yBottom; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(drySplitX, y);
    ctx.stroke();
  }

  // Glossy rain-slicked flagstones on right side
  paintWatercolorWashLayer(
    ctx,
    { x: drySplitX, y: yTop, w: 1024 - drySplitX, h: yBottom - yTop },
    ['#546b7a', '#3d5362', '#2c404e'],
    seed + 7
  );
  ctx.strokeStyle = 'rgba(20, 28, 34, 0.56)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row += 1) {
    const y = yTop + 22 + row * 28;
    ctx.beginPath();
    ctx.moveTo(drySplitX, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
    const shift = row % 2 === 0 ? 40 : 88;
    for (let x = drySplitX + shift; x < 1024; x += 116) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 14, y + 28);
      ctx.stroke();
    }
  }

  // Stone threshold curb separating dry boards & wet flagstones
  ctx.fillStyle = '#6f6c66';
  ctx.fillRect(drySplitX - 8, yTop, 16, yBottom - yTop);
  ctx.strokeStyle = '#26221e';
  ctx.strokeRect(drySplitX - 8, yTop, 16, yBottom - yTop);

  const puddleGrad = ctx.createRadialGradient(738, 446, 18, 738, 446, 165);
  puddleGrad.addColorStop(0, 'rgba(182, 236, 252, 0.36)');
  puddleGrad.addColorStop(1, 'rgba(182, 236, 252, 0)');
  ctx.fillStyle = puddleGrad;
  ctx.beginPath();
  ctx.ellipse(738, 446, 165, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintStoneBridgeArchway(ctx, x, y, w, h, seed = 31) {
  paintWatercolorWashLayer(ctx, { x, y, w, h }, ['#5c6d6b', '#415152', '#2d3b3d'], seed);
  paintCutStoneBlocks(ctx, x, y, w, h, seed, true);
  ctx.save();
  ctx.fillStyle = '#202226';
  ctx.beginPath();
  ctx.moveTo(x + 26, y + h);
  ctx.lineTo(x + 26, y + 60);
  ctx.arc(x + w * 0.5, y + 60, w * 0.5 - 26, Math.PI, 0);
  ctx.lineTo(x + w - 26, y + h);
  ctx.closePath();
  ctx.fill();

  strokeInkContourPath(
    ctx,
    [{ x, y: y + h }, { x, y }, { x: x + w, y }, { x: x + w, y: y + h }],
    '#1c2425',
    2.6,
    false
  );
  paintGouacheDabCluster(ctx, x + 28, y + 22, 24, 11, '#4d8a6b', 5, seed);
  paintGouacheDabCluster(ctx, x + w - 28, y + 26, 20, 10, '#4d8a6b', 4, seed + 3);
  ctx.restore();
}

import {
  paintWatercolorWashLayer,
  paintGouacheDabCluster,
  strokeInkContourPath,
  paintCutStoneBlocks,
} from '../visual/watercolor-brush-engine.js';
import {
  createDeterministicRng,
  pullDeterministicFloat,
  computeStoneContractExposure,
} from '../core/rainline-wash-engine.js';