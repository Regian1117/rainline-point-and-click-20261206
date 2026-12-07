export function paintWatercolorWashLayer(ctx, bounds, stops = [], seed = 1) {
  const x = bounds?.x ?? 0;
  const y = bounds?.y ?? 0;
  const w = bounds?.w ?? 1024;
  const h = bounds?.h ?? 472;
  const palette = stops.length > 0 ? stops : ['#271a13', '#233849', '#496678'];

  ctx.save();
  const baseGrad = ctx.createLinearGradient(x, y, x + w * 0.85, y + h);
  for (let i = 0; i < palette.length; i += 1) {
    baseGrad.addColorStop(palette.length === 1 ? 0 : i / (palette.length - 1), palette[i]);
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(x, y, w, h);

  let s = (Math.floor(seed) || 1) >>> 0;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = 0; i < 14; i += 1) {
    const cx = x + nextRand() * w;
    const cy = y + nextRand() * h;
    const rx = 64 + nextRand() * 145;
    const color = palette[i % palette.length];
    const bloom = ctx.createRadialGradient(cx, cy, rx * 0.1, cx, cy, rx);
    bloom.addColorStop(0, hexToRgba(color, 0.22));
    bloom.addColorStop(0.68, hexToRgba(color, 0.08));
    bloom.addColorStop(1, hexToRgba(color, 0));
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintGouacheDabCluster(ctx, cx, cy, radiusX, radiusY, color, count = 7, seed = 3) {
  ctx.save();
  let s = (Math.floor(seed) || 3) >>> 0;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (let i = 0; i < count; i += 1) {
    const ox = (nextRand() - 0.5) * radiusX * 1.4;
    const oy = (nextRand() - 0.5) * radiusY * 1.2;
    const drx = radiusX * (0.42 + nextRand() * 0.5);
    const dry = radiusY * (0.4 + nextRand() * 0.45);
    const rot = (nextRand() - 0.5) * 0.8;
    ctx.fillStyle = hexToRgba(color, 0.48 + nextRand() * 0.36);
    ctx.beginPath();
    ctx.ellipse(cx + ox, cy + oy, drx, dry, rot, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function strokeInkContourPath(ctx, points = [], strokeColor = '#211812', lineWidth = 2.1, closed = false) {
  if (!Array.isArray(points) || points.length < 2) return;
  ctx.save();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const midX = (prev.x + curr.x) * 0.5;
    const midY = (prev.y + curr.y) * 0.5;
    ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last.x, last.y);
  if (closed) ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

export function paintRadialLanternBloom(ctx, x, y, radius, warmHex = '#ffbe55', alpha = 0.55) {
  ctx.save();
  const outer = ctx.createRadialGradient(x, y, radius * 0.06, x, y, radius);
  outer.addColorStop(0, hexToRgba('#fff3c4', Math.min(0.95, alpha * 1.35)));
  outer.addColorStop(0.28, hexToRgba(warmHex, alpha));
  outer.addColorStop(0.66, hexToRgba('#e87c24', alpha * 0.32));
  outer.addColorStop(1, hexToRgba('#e87c24', 0));
  ctx.fillStyle = outer;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintPaperGrainOverlay(ctx, bounds, seed = 9, strength = 0.06) {
  const x = bounds?.x ?? 0;
  const y = bounds?.y ?? 0;
  const w = bounds?.w ?? 1024;
  const h = bounds?.h ?? 472;
  let s = (Math.floor(seed) || 9) >>> 0;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  ctx.save();
  for (let i = 0; i < 65; i += 1) {
    const px = x + nextRand() * w;
    const py = y + nextRand() * h;
    const len = 14 + nextRand() * 38;
    ctx.strokeStyle = i % 2 === 0
      ? `rgba(255, 244, 220, ${(strength * 0.8).toFixed(3)})`
      : `rgba(14, 18, 24, ${strength.toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py + (nextRand() - 0.5) * 4);
    ctx.stroke();
  }
  ctx.restore();
}

function hexToRgba(hex, alpha) {
  const clean = String(hex || '#223344').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}
