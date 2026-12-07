export function paintWatercolorWashLayer(ctx, bounds, stops = [], seed = 1) {
  const x = bounds?.x ?? 0;
  const y = bounds?.y ?? 0;
  const w = bounds?.w ?? 1024;
  const h = bounds?.h ?? 472;
  const palette = stops.length > 0 ? stops : ['#526f80', '#7395a6', '#a8c2cc'];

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

  for (let i = 0; i < 16; i += 1) {
    const cx = x + nextRand() * w;
    const cy = y + nextRand() * h;
    const rx = 68 + nextRand() * 145;
    const color = palette[i % palette.length];
    const bloom = ctx.createRadialGradient(cx, cy, rx * 0.08, cx, cy, rx);
    bloom.addColorStop(0, hexToRgba(color, 0.28));
    bloom.addColorStop(0.55, hexToRgba(color, 0.14));
    bloom.addColorStop(1, hexToRgba(color, 0));
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(cx, cy, rx, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luminous watercolor paper-lift glaze
  const glaze = ctx.createRadialGradient(x + w * 0.38, y + h * 0.25, 16, x + w * 0.38, y + h * 0.25, Math.max(w, h) * 0.72);
  glaze.addColorStop(0, 'rgba(255, 246, 224, 0.13)');
  glaze.addColorStop(1, 'rgba(255, 246, 224, 0)');
  ctx.fillStyle = glaze;
  ctx.fillRect(x, y, w, h);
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
    const ox = (nextRand() - 0.5) * radiusX * 1.45;
    const oy = (nextRand() - 0.5) * radiusY * 1.25;
    const drx = radiusX * (0.4 + nextRand() * 0.52);
    const dry = radiusY * (0.38 + nextRand() * 0.45);
    const rot = (nextRand() - 0.5) * 0.85;
    ctx.fillStyle = hexToRgba(color, 0.54 + nextRand() * 0.34);
    ctx.beginPath();
    ctx.ellipse(cx + ox, cy + oy, drx, dry, rot, 0, Math.PI * 2);
    ctx.fill();
    if (i % 2 === 0) {
      ctx.fillStyle = 'rgba(245, 248, 226, 0.16)';
      ctx.beginPath();
      ctx.ellipse(cx + ox - drx * 0.18, cy + oy - dry * 0.2, drx * 0.55, dry * 0.42, rot, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function strokeInkContourPath(ctx, points = [], strokeColor = '#281b13', lineWidth = 2.1, closed = false) {
  if (!Array.isArray(points) || points.length < 2) return;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const tracePath = (dx, dy) => {
    ctx.beginPath();
    ctx.moveTo(points[0].x + dx, points[0].y + dy);
    for (let i = 1; i < points.length; i += 1) {
      const prev = points[i - 1];
      const curr = points[i];
      ctx.quadraticCurveTo(prev.x + dx, prev.y + dy, (prev.x + curr.x) * 0.5 + dx, (prev.y + curr.y) * 0.5 + dy);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x + dx, last.y + dy);
    if (closed) ctx.closePath();
    ctx.stroke();
  };
  ctx.strokeStyle = 'rgba(40, 26, 16, 0.28)';
  ctx.lineWidth = lineWidth + 1.2;
  tracePath(0.6, 0.8);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  tracePath(0, 0);
  ctx.restore();
}

export function paintCutStoneBlocks(ctx, x, y, w, h, seed = 11, wet = true) {
  ctx.save();
  let s = (Math.floor(seed) || 11) >>> 0;
  const nextRand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rows = Math.max(3, Math.round(h / 34));
  const rowH = h / rows;
  const stoneShades = wet ? ['#6a6f6b', '#5d6563', '#75776f', '#545e5e'] : ['#7e7063', '#6e6358', '#86786a', '#63594f'];

  for (let r = 0; r < rows; r += 1) {
    const sy = y + r * rowH;
    let sx = x;
    let col = 0;
    while (sx < x + w - 4) {
      const bw = Math.min(x + w - sx, (r % 2 === 0 && col === 0 ? 34 : 46 + Math.round(nextRand() * 26)));
      const shade = stoneShades[(r + col + Math.floor(nextRand() * 4)) % stoneShades.length];
      ctx.fillStyle = shade;
      ctx.fillRect(sx + 1, sy + 1, Math.max(4, bw - 2), Math.max(4, rowH - 2));
      ctx.strokeStyle = wet ? 'rgba(204, 236, 242, 0.28)' : 'rgba(255, 236, 200, 0.22)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sx + 2, sy + 2);
      ctx.lineTo(sx + bw - 3, sy + 2);
      ctx.stroke();
      ctx.strokeStyle = '#251e19';
      ctx.lineWidth = 1.9;
      ctx.strokeRect(sx + 1, sy + 1, Math.max(4, bw - 2), Math.max(4, rowH - 2));
      sx += bw;
      col += 1;
    }
  }
  ctx.restore();
}

export function paintRadialLanternBloom(ctx, x, y, radius, warmHex = '#ffbe55', alpha = 0.55) {
  ctx.save();
  const outer = ctx.createRadialGradient(x, y, radius * 0.06, x, y, radius);
  outer.addColorStop(0, hexToRgba('#fff6d2', Math.min(0.95, alpha * 1.35)));
  outer.addColorStop(0.28, hexToRgba(warmHex, alpha));
  outer.addColorStop(0.68, hexToRgba('#e87c24', alpha * 0.34));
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
      ? `rgba(255, 246, 224, ${(strength * 0.9).toFixed(3)})`
      : `rgba(38, 28, 20, ${(strength * 0.75).toFixed(3)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + len, py + (nextRand() - 0.5) * 4);
    ctx.stroke();
  }
  ctx.restore();
}

function hexToRgba(hex, alpha) {
  const clean = String(hex || '#445566').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}