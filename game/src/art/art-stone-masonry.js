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
  ctx.translate(x, y);
  const faceW = w - 26;
  const insetY = Math.min(52, h - 88);
  const ledge = new Path2D(`M 11 4 l ${faceW - 3} 2 9 11 -5 21 -17 5 -${faceW - 20} -3 -9 -9 Z`);
  const ledgeShade = ctx.createLinearGradient(0, 4, 0, 44);
  ledgeShade.addColorStop(0, '#9ba49d');
  ledgeShade.addColorStop(0.2, '#565e5b');
  ledgeShade.addColorStop(0.86, '#414a4c');
  ledgeShade.addColorStop(1, '#2f3737');
  ctx.fillStyle = ledgeShade;
  ctx.fill(ledge);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 17px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = `rgba(255, 249, 231, ${Math.min(1, 0.77 + exposure.chalkOpacity * 0.23)})`;
  ctx.fillText('CHALK: 4 MON', faceW / 2 + 5, 23, faceW - 20);
  ctx.strokeStyle = '#dce9e580';
  ctx.lineWidth = 1.4;
  ctx.stroke(new Path2D(`M ${faceW - 32} 30 q 11 4 13 9 t 23 3 M ${faceW - 22} 32 q 4 13 21 14`));

  const tablet = new Path2D(`M 11 ${insetY} l ${faceW - 18} 2 7 8 -2 12 3 51 -11 11 -${faceW - 25} -2 -15 -9 2 -47 -3 -16 Z`);
  const slate = ctx.createLinearGradient(0, insetY, 0, insetY + 84);
  slate.addColorStop(0, '#101919');
  slate.addColorStop(0.45, '#203334');
  slate.addColorStop(1, '#121e24');
  ctx.fillStyle = slate;
  ctx.strokeStyle = '#87988b';
  ctx.lineWidth = 4;
  ctx.stroke(tablet);
  ctx.fill(tablet);
  ctx.strokeStyle = '#151e20';
  ctx.lineWidth = 1.5;
  ctx.stroke(tablet);
  paintGouacheDabCluster(ctx, 16, insetY + 75, 16, 7, '#54835d', 5, 17);
  paintGouacheDabCluster(ctx, faceW - 10, insetY + 6, 16, 6, '#628d61', 5, 26);
  ctx.shadowColor = '#41e6a997';
  ctx.shadowBlur = 5 + 6 * exposure.emeraldGlow;
  ctx.fillStyle = '#78ffcf';
  ctx.font = '700 22px "Segoe UI", Arial, sans-serif';
  ctx.fillText('12 SILVER', faceW / 2 + 2, insetY + 33, faceW - 22);
  ctx.fillStyle = '#b4ffe6';
  ctx.font = '700 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText('MILL SHARE', faceW / 2 + 2, insetY + 57, faceW - 22);
  ctx.shadowBlur = 0;

  const runoff = ctx.createLinearGradient(0, 10, 0, h);
  runoff.addColorStop(0, '#e6f5f444');
  runoff.addColorStop(0.33, '#eefcf6dd');
  runoff.addColorStop(0.7, '#c4e5e387');
  runoff.addColorStop(1, '#e7fff4ea');
  ctx.strokeStyle = runoff;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    const streamX = w - 19 + i * 5;
    ctx.lineWidth = 3.2 - i * 0.6;
    ctx.beginPath();
    ctx.moveTo(streamX, 12 + i * 6);
    ctx.bezierCurveTo(streamX + 7, h * 0.33, streamX - 10, h * 0.67, streamX + 1, h - 8);
    ctx.stroke();
  }
  paintGouacheDabCluster(ctx, w - 15, h - 9, 11, 5, '#e0efea', 8, 32);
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
  ctx.strokeStyle = '#b1d7db58';
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 8; i += 1) {
    const x = drySplitX + 34 + i * (1024 - drySplitX - 78) / 8;
    const y = yTop + 34 + (i * 19) % Math.max(1, yBottom - yTop - 40);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 17, y + 5, x + 38, y + 1);
    ctx.stroke();
  }
  for (let y = yTop + 9; y < yBottom - 5; y += 19) {
    paintGouacheDabCluster(ctx, drySplitX + 4 + Math.sin(y + seed) * 4, y, 7, 4, '#6b8760', 5, y + seed);
  }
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
