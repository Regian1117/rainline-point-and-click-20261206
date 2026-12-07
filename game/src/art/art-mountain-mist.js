export function paintMountainMistBackdrop(ctx, palette = {}, seed = 1, t = 0) {
  const skyStops = palette.skyStops || DEFAULT_SKY_STOPS;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 356 }, skyStops, seed);

  const ridgeSpecs = [
    { baseY: 238, amp: 58, color: palette.farRidge || '#5c7c8c', ink: '#3b5362', step: 112 },
    { baseY: 274, amp: 46, color: palette.midRidge || '#486b73', ink: '#2c464f', step: 86 },
    { baseY: 306, amp: 34, color: palette.nearRidge || '#375953', ink: '#223b37', step: 74 },
  ];

  for (let r = 0; r < ridgeSpecs.length; r += 1) {
    const spec = ridgeSpecs[r];
    const pts = buildRidgeContour(spec.baseY, spec.amp, spec.step, seed + r * 17);
    ctx.save();
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.moveTo(0, 388);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.lineTo(1024, 388);
    ctx.closePath();
    ctx.fill();
    strokeInkContourPath(ctx, pts, spec.ink, 1.7, false);
    if (r >= 1) paintPineCrestAccents(ctx, pts, spec.ink, seed + r * 29);
    ctx.restore();
  }

  paintTerracedTeaHills(ctx, palette.teaRow || '#457860', seed + 41);
  paintDriftingMistRibbons(ctx, palette.mistTint || 'rgba(232, 245, 246, 0.34)', seed + 7, t);
  paintPaperGrainOverlay(ctx, { x: 0, y: 32, w: 1024, h: 356 }, seed + 19, 0.045);
}

export function paintTerracedTeaHills(ctx, shrubColor = '#457860', seed = 41) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let band = 0; band < 3; band += 1) {
    const y = 278 + band * 26;
    const xStart = 396 + band * 34;
    ctx.fillStyle = band === 0 ? '#366150' : shrubColor;
    ctx.beginPath();
    ctx.moveTo(xStart, y + 30);
    ctx.quadraticCurveTo(xStart + 220, y - 16, 1024, y + 18);
    ctx.lineTo(1024, y + 52);
    ctx.lineTo(xStart, y + 52);
    ctx.closePath();
    ctx.fill();

    for (let k = 0; k < 5; k += 1) {
      const cx = xStart + 65 + k * 105 + pullDeterministicFloat(rng) * 24;
      const cy = y + 8 + pullDeterministicFloat(rng) * 8;
      paintGouacheDabCluster(ctx, cx, cy, 34, 12, '#5a9473', 4, seed + k + band * 9);
    }
  }
  ctx.restore();
}

export function paintDriftingMistRibbons(ctx, mistTint, seed = 7, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let i = 0; i < 7; i += 1) {
    const drift = Math.sin(t * 0.45 + i * 1.1) * 28;
    const x = 160 + pullDeterministicFloat(rng) * 660 + drift;
    const y = 128 + i * 26 + pullDeterministicFloat(rng) * 14;
    const w = 210 + pullDeterministicFloat(rng) * 150;
    const grad = ctx.createLinearGradient(x - w * 0.5, y, x + w * 0.5, y);
    grad.addColorStop(0, 'rgba(235, 247, 248, 0)');
    grad.addColorStop(0.5, mistTint);
    grad.addColorStop(1, 'rgba(235, 247, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.5, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function paintPineCrestAccents(ctx, pts, inkColor, seed) {
  const rng = createDeterministicRng(seed);
  ctx.strokeStyle = inkColor;
  ctx.lineWidth = 1.4;
  for (let i = 1; i < pts.length - 1; i += 2) {
    const p = pts[i];
    if (pullDeterministicFloat(rng) > 0.35) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y - 11);
      ctx.moveTo(p.x - 5, p.y - 4);
      ctx.lineTo(p.x, p.y - 9);
      ctx.lineTo(p.x + 5, p.y - 4);
      ctx.stroke();
    }
  }
}

function buildRidgeContour(baseY, amp, stepX, seed) {
  const rng = createDeterministicRng(seed);
  const pts = [];
  for (let x = 0; x <= 1024 + stepX; x += stepX) {
    const cx = Math.min(1024, x);
    const wave = Math.sin(cx * 0.008 + seed) * amp * 0.65;
    const jitter = (pullDeterministicFloat(rng) - 0.5) * amp * 0.68;
    pts.push({ x: cx, y: Math.round(baseY - Math.abs(wave + jitter)) });
  }
  return pts;
}

import {
  paintWatercolorWashLayer,
  paintGouacheDabCluster,
  strokeInkContourPath,
  paintPaperGrainOverlay,
} from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';

const DEFAULT_SKY_STOPS = ['#5d7d8f', '#87aab8', '#bfd5db'];