export function paintWaterwheelRiverGorge(ctx, wheelConfig = {}, surgeLevel = 0.4, t = 0) {
  const riverTop = wheelConfig.riverTop || 336;
  const riverH = wheelConfig.riverH || 168;

  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: riverTop, w: 1024, h: riverH },
    ['#2a736e', '#1c5354', '#103137'],
    wheelConfig.seed || 29
  );
  paintRushingRiverRapids(ctx, riverTop, riverH, surgeLevel, wheelConfig.seed || 29, t);
  paintCedarSluiceWheel(ctx, wheelConfig.wheelX || 296, wheelConfig.wheelY || 314, wheelConfig.wheelR || 86, t);
}

export function paintCedarSluiceWheel(ctx, cx, cy, radius = 86, t = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  const rotation = t * 0.72;
  ctx.rotate(rotation);

  ctx.strokeStyle = '#6c4625';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#24170d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 5, 0, Math.PI * 2);
  ctx.arc(0, 0, radius - 5, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    ctx.strokeStyle = '#5a391e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (radius + 6), Math.sin(a) * (radius + 6));
    ctx.stroke();

    ctx.fillStyle = '#8b5e36';
    ctx.save();
    ctx.translate(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.rotate(a);
    ctx.fillRect(-5, -12, 12, 24);
    ctx.strokeStyle = '#21140b';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-5, -12, 12, 24);
    ctx.restore();
  }

  ctx.fillStyle = '#f5c74d';
  ctx.beginPath();
  ctx.arc(0, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#23170b';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();
}

export function paintRushingRiverRapids(ctx, yTop, height, surgeLevel = 0.4, seed = 29, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  const count = Math.round(16 + surgeLevel * 12);
  for (let i = 0; i < count; i += 1) {
    const baseX = pullDeterministicFloat(rng) * 1024;
    const x = (baseX + t * (95 + surgeLevel * 50)) % 1024;
    const y = yTop + 14 + pullDeterministicFloat(rng) * (height - 28);
    const len = 34 + pullDeterministicFloat(rng) * 48;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(225, 250, 246, 0.56)' : 'rgba(154, 224, 218, 0.36)';
    ctx.lineWidth = i % 3 === 0 ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(x - len * 0.5, y);
    ctx.quadraticCurveTo(x, y - 5, x + len * 0.5, y + 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintWharfWeirFloodgate(ctx, x, y, sealed = false, t = 0) {
  ctx.save();
  ctx.fillStyle = '#332924';
  ctx.fillRect(x - 48, y - 76, 96, 174);
  ctx.strokeStyle = '#191411';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 48, y - 76, 96, 174);

  const rot = sealed ? 0.62 : t * 0.28;
  ctx.translate(x, y - 6);
  ctx.rotate(rot);
  ctx.strokeStyle = sealed ? '#ffe078' : '#ebb84d';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 48, Math.sin(a) * 48);
    ctx.stroke();
  }
  ctx.fillStyle = '#241a13';
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';
