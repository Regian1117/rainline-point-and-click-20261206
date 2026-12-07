export function paintStorybookVillagerPortrait(ctx, actorId, x, y, w = 72, h = 72) {
  const preset = getPortraitPalettePreset(actorId);
  ctx.save();

  const bgGrad = ctx.createLinearGradient(x, y, x, y + h);
  bgGrad.addColorStop(0, preset.bgTop);
  bgGrad.addColorStop(1, preset.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(x, y, w, h);

  const rimGrad = ctx.createRadialGradient(x + w * 0.5, y + h * 0.42, 5, x + w * 0.5, y + h * 0.42, w * 0.68);
  rimGrad.addColorStop(0, preset.rimGlow);
  rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rimGrad;
  ctx.fillRect(x, y, w, h);

  const cx = x + w * 0.5;
  const cy = y + h * 0.54;
  const s = Math.min(w, h) / 76;

  // Shoulders & layered collar
  ctx.fillStyle = preset.garment;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + h - 2);
  ctx.quadraticCurveTo(cx, cy + 2 * s, x + w - 6, y + h - 2);
  ctx.fill();
  ctx.strokeStyle = '#221712';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = preset.collar;
  ctx.beginPath();
  ctx.moveTo(cx - 11 * s, cy + 14 * s);
  ctx.lineTo(cx, cy + 26 * s);
  ctx.lineTo(cx + 11 * s, cy + 14 * s);
  ctx.closePath();
  ctx.fill();

  // Expressive head with warm cheek shade
  ctx.fillStyle = preset.skin;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 8 * s, 16 * s, 19 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(218, 128, 96, 0.28)';
  ctx.beginPath();
  ctx.arc(cx - 7 * s, cy - 4 * s, 4 * s, 0, Math.PI * 2);
  ctx.arc(cx + 7 * s, cy - 4 * s, 4 * s, 0, Math.PI * 2);
  ctx.fill();

  // Hair & signature ornament
  ctx.fillStyle = preset.hair;
  ctx.beginPath();
  ctx.arc(cx, cy - 16 * s, 16.5 * s, Math.PI, Math.PI * 2);
  ctx.fill();

  if (actorId === 'rin') {
    ctx.beginPath();
    ctx.arc(cx, cy - 31 * s, 6 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f2b850';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 10 * s, cy - 31 * s);
    ctx.lineTo(cx + 10 * s, cy - 31 * s);
    ctx.stroke();
  } else if (actorId === 'matsu') {
    ctx.fillStyle = '#e4e8ec';
    ctx.beginPath();
    ctx.moveTo(cx - 8 * s, cy + 3 * s);
    ctx.lineTo(cx + 8 * s, cy + 3 * s);
    ctx.lineTo(cx, cy + 17 * s);
    ctx.closePath();
    ctx.fill();
  } else if (actorId === 'sora') {
    ctx.fillStyle = '#e0ad58';
    ctx.beginPath();
    ctx.moveTo(cx - 26 * s, cy - 20 * s);
    ctx.lineTo(cx, cy - 35 * s);
    ctx.lineTo(cx + 26 * s, cy - 20 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Crisp eyes with white catchlights & expression
  ctx.fillStyle = '#1b1718';
  ctx.beginPath();
  ctx.arc(cx - 5.5 * s, cy - 8 * s, 2.3 * s, 0, Math.PI * 2);
  ctx.arc(cx + 5.5 * s, cy - 8 * s, 2.3 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 6.1 * s, cy - 8.7 * s, 0.8 * s, 0, Math.PI * 2);
  ctx.arc(cx + 4.9 * s, cy - 8.7 * s, 0.8 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#6c4232';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  if (actorId === 'kazu') {
    ctx.moveTo(cx - 9 * s, cy - 14 * s);
    ctx.lineTo(cx - 3 * s, cy - 11 * s);
    ctx.moveTo(cx + 9 * s, cy - 14 * s);
    ctx.lineTo(cx + 3 * s, cy - 11 * s);
    ctx.moveTo(cx - 4.5 * s, cy + 2 * s);
    ctx.quadraticCurveTo(cx, cy - 1.5 * s, cx + 4.5 * s, cy + 2 * s);
  } else {
    ctx.moveTo(cx - 4.5 * s, cy + 1 * s);
    ctx.quadraticCurveTo(cx, cy + 4 * s, cx + 4.5 * s, cy + 1 * s);
  }
  ctx.stroke();

  ctx.strokeStyle = '#734a24';
  ctx.lineWidth = 2.6;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.strokeStyle = '#ecc56a';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 3.5, y + 3.5, w - 7, h - 7);
  ctx.restore();
}

export function getPortraitPalettePreset(actorId) {
  return PORTRAIT_PRESETS[actorId] || PORTRAIT_PRESETS.rin;
}

const PORTRAIT_PRESETS = {
  rin: {
    bgTop: '#4e7588',
    bgBottom: '#2b4352',
    rimGlow: 'rgba(255, 224, 152, 0.42)',
    garment: '#386280',
    collar: '#e2a452',
    skin: '#f2d4b8',
    hair: '#1a1c24',
  },
  kazu: {
    bgTop: '#5e4b6b',
    bgBottom: '#2d2336',
    rimGlow: 'rgba(196, 222, 246, 0.34)',
    garment: '#5a4569',
    collar: '#b85046',
    skin: '#e8c4a4',
    hair: '#1e1d26',
  },
  matsu: {
    bgTop: '#875529',
    bgBottom: '#422813',
    rimGlow: 'rgba(255, 212, 120, 0.46)',
    garment: '#8f5e32',
    collar: '#ecc46a',
    skin: '#e8c8a8',
    hair: '#dce2e8',
  },
  toma: {
    bgTop: '#456b58',
    bgBottom: '#233b30',
    rimGlow: 'rgba(176, 240, 206, 0.32)',
    garment: '#476d53',
    collar: '#d2b262',
    skin: '#e8c8a8',
    hair: '#221f1c',
  },
  saki: {
    bgTop: '#72424d',
    bgBottom: '#352026',
    rimGlow: 'rgba(255, 200, 148, 0.34)',
    garment: '#7d4854',
    collar: '#eab264',
    skin: '#f2d5bc',
    hair: '#1b1920',
  },
  mei: {
    bgTop: '#3e6873',
    bgBottom: '#203840',
    rimGlow: 'rgba(136, 246, 220, 0.36)',
    garment: '#366f7a',
    collar: '#7af0cb',
    skin: '#f2d7be',
    hair: '#191c24',
  },
  sora: {
    bgTop: '#7a5828',
    bgBottom: '#303b4d',
    rimGlow: 'rgba(255, 214, 110, 0.44)',
    garment: '#ee9f28',
    collar: '#233356',
    skin: '#f2d4b8',
    hair: '#191b22',
  },
};