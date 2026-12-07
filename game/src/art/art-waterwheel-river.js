export function paintWaterwheelRiverGorge(ctx, wheelConfig = {}, surgeLevel = 0.4, t = 0) {
  const riverTop = wheelConfig.riverTop || 336;
  const riverH = wheelConfig.riverH || 178;

  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: riverTop, w: 1024, h: riverH },
    ['#4c9c94', '#317977', '#1e5358'],
    wheelConfig.seed || 29
  );
  paintRushingRiverRapids(ctx, riverTop, riverH, surgeLevel, wheelConfig.seed || 29, t);
  paintCedarSluiceWheel(ctx, wheelConfig.wheelX || 224, wheelConfig.wheelY || 332, wheelConfig.wheelR || 100, t);
}

export function paintCedarSluiceWheel(ctx, cx, cy, radius = 100, t = 0) {
  ctx.save();
  // Timber A-frame axle support behind wheel
  ctx.strokeStyle = '#4e311a';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(cx - radius * 0.55, cy + radius * 0.78);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + radius * 0.55, cy + radius * 0.78);
  ctx.stroke();

  ctx.translate(cx, cy);
  ctx.rotate(t * 0.72);

  ctx.strokeStyle = '#7c512c';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#26170d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, radius + 5.5, 0, Math.PI * 2);
  ctx.arc(0, 0, radius - 5.5, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i += 1) {
    const a = (i * Math.PI) / 4;
    ctx.strokeStyle = '#684222';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * (radius + 6), Math.sin(a) * (radius + 6));
    ctx.stroke();

    ctx.fillStyle = '#9b6a3e';
    ctx.save();
    ctx.translate(Math.cos(a) * radius, Math.sin(a) * radius);
    ctx.rotate(a);
    ctx.fillRect(-6, -13, 13, 26);
    ctx.strokeStyle = '#22150c';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-6, -13, 13, 26);
    ctx.restore();
  }

  ctx.fillStyle = '#f6cb52';
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#23170b';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.restore();
}

export function paintRushingRiverRapids(ctx, yTop, height, surgeLevel = 0.4, seed = 29, t = 0) {
  const rng = createDeterministicRng(seed);
  ctx.save();
  const count = Math.round(18 + surgeLevel * 14);
  for (let i = 0; i < count; i += 1) {
    const baseX = pullDeterministicFloat(rng) * 1024;
    const x = (baseX + t * (95 + surgeLevel * 50)) % 1024;
    const y = yTop + 14 + pullDeterministicFloat(rng) * (height - 28);
    const len = 36 + pullDeterministicFloat(rng) * 52;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(236, 254, 250, 0.68)' : 'rgba(176, 238, 232, 0.44)';
    ctx.lineWidth = i % 3 === 0 ? 3.2 : 2.1;
    ctx.beginPath();
    ctx.moveTo(x - len * 0.5, y);
    ctx.quadraticCurveTo(x, y - 5, x + len * 0.5, y + 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintWharfWeirFloodgate(ctx, x, y, sealed = false, t = 0) {
  ctx.save();
  ctx.fillStyle = '#6d6964';
  ctx.fillRect(x - 52, y - 80, 104, 182);
  ctx.strokeStyle = '#241e19';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 52, y - 80, 104, 182);
  ctx.fillStyle = '#47423d';
  ctx.fillRect(x - 36, y - 62, 72, 146);

  const rot = sealed ? 0.62 : t * 0.28;
  ctx.translate(x, y - 6);
  ctx.rotate(rot);
  ctx.strokeStyle = sealed ? '#ffe482' : '#f2c154';
  ctx.lineWidth = 7.5;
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
  ctx.fillStyle = '#2c2017';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

import { paintWatercolorWashLayer } from '../visual/watercolor-brush-engine.js';
import { createDeterministicRng, pullDeterministicFloat } from '../core/rainline-wash-engine.js';