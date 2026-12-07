export function paintMountainMistBackdrop(ctx, palette = {}, seed = 1, t = 0) {
  const skyStops = palette.skyStops || DEFAULT_SKY_STOPS;
  paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 340 }, skyStops, seed);

  const ridgeSpecs = [
    { baseY: 278, amp: 56, color: palette.farRidge || '#213442', ink: '#16222c', step: 112 },
    { baseY: 304, amp: 44, color: palette.midRidge || '#294452', ink: '#182933', step: 86 },
  ];

  for (let r = 0; r < ridgeSpecs.length; r += 1) {
    const spec = ridgeSpecs[r];
    const pts = buildRidgeContour(spec.baseY, spec.amp, spec.step, seed + r * 17);
    ctx.save();
    ctx.fillStyle = spec.color;
    ctx.beginPath();
    ctx.moveTo(0, 340);
    for (const p of pts) {
      ctx.lineTo(p.x, p.y);
    }
    ctx.lineTo(1024, 340);
    ctx.closePath();
    ctx.fill();
    strokeInkContourPath(ctx, pts, spec.ink, 1.8, false);
    ctx.restore();
  }

  paintTerracedTeaHills(ctx, palette.teaRow || '#264d42', seed + 41);
  paintDriftingMistRibbons(ctx, palette.mistTint || 'rgba(208, 232, 236, 0.24)', seed + 7, t);
  paintPaperGrainOverlay(ctx, { x: 0, y: 32, w: 1024, h: 310 }, seed + 19, 0.05);
}

export function paintTerracedTeaHills(ctx, shrubColor = '#264d42', seed = 41) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let band = 0; band < 3; band += 1) {
    const y = 262 + band * 26;
    const xStart = 390 + band * 34;
    ctx.fillStyle = band === 0 ? '#1d3c36' : shrubColor;
    ctx.beginPath();
    ctx.moveTo(xStart, y + 28);
    ctx.quadraticCurveTo(xStart + 220, y - 16, 1024, y + 18);
    ctx.lineTo(1024, y + 48);
    ctx.lineTo(xStart, y + 48);
    ctx.closePath();
    ctx.fill();

    for (let k = 0; k < 5; k += 1) {
      const cx = xStart + 65 + k * 105 + pullDeterministicFloat(rng) * 24;
      const cy = y + 8 + pullDeterministicFloat(rng) * 8;
      paintGouacheDabCluster(ctx, cx, cy, 34, 12, '#356656', 4, seed + k + band * 9);
    }
  }
  ctx.restore();
}

export function paintDriftingMistRibbons(ctx, mistTint, seed = 7, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  for (let i = 0; i < 6; i += 1) {
    const drift = Math.sin(t * 0.45 + i * 1.1) * 28;
    const x = 180 + pullDeterministicFloat(rng) * 620 + drift;
    const y = 148 + i * 28 + pullDeterministicFloat(rng) * 14;
    const w = 190 + pullDeterministicFloat(rng) * 140;
    const grad = ctx.createLinearGradient(x - w * 0.5, y, x + w * 0.5, y);
    grad.addColorStop(0, 'rgba(220, 240, 244, 0)');
    grad.addColorStop(0.5, mistTint);
    grad.addColorStop(1, 'rgba(220, 240, 244, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.5, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function buildRidgeContour(baseY, amp, stepX, seed) {
  const rng = createDeterministicRng(seed);
  const pts = [];
  for (let x = 0; x <= 1024 + stepX; x += stepX) {
    const cx = Math.min(1024, x);
    const wave = Math.sin(cx * 0.008 + seed) * amp * 0.65;
    const jitter = (pullDeterministicFloat(rng) - 0.5) * amp * 0.7;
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

const DEFAULT_SKY_STOPS = ['#291b13', '#233646', '#4c697a'];
