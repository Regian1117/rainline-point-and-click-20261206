export function paintStorybookVillagerPortrait(ctx, actorId, x, y, w = 78, h = 92) {
  const preset = getPortraitPalettePreset(actorId);
  ctx.save();

  const bgGrad = ctx.createLinearGradient(x, y, x, y + h);
  bgGrad.addColorStop(0, preset.bgTop);
  bgGrad.addColorStop(1, preset.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(x, y, w, h);

  // Rim light halo behind portrait silhouette
  const rimGrad = ctx.createRadialGradient(x + w * 0.5, y + h * 0.44, 6, x + w * 0.5, y + h * 0.44, w * 0.65);
  rimGrad.addColorStop(0, preset.rimGlow);
  rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rimGrad;
  ctx.fillRect(x, y, w, h);

  const cx = x + w * 0.5;
  const cy = y + h * 0.52;

  // Shoulders & layered collar
  ctx.fillStyle = preset.garment;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h);
  ctx.quadraticCurveTo(cx, cy + 4, x + w - 8, y + h);
  ctx.fill();
  ctx.strokeStyle = '#1b1512';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = preset.collar;
  ctx.beginPath();
  ctx.moveTo(cx - 12, cy + 15);
  ctx.lineTo(cx, cy + 28);
  ctx.lineTo(cx + 12, cy + 15);
  ctx.closePath();
  ctx.fill();

  // Head & expressive brow
  ctx.fillStyle = preset.skin;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 9, 17, 20.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hair & signature ornament
  ctx.fillStyle = preset.hair;
  ctx.beginPath();
  ctx.arc(cx, cy - 17, 17.5, Math.PI, Math.PI * 2);
  ctx.fill();

  if (actorId === 'rin') {
    ctx.beginPath();
    ctx.arc(cx, cy - 34, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e7a448';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 11, cy - 34);
    ctx.lineTo(cx + 11, cy - 34);
    ctx.stroke();
  } else if (actorId === 'matsu') {
    ctx.fillStyle = '#dbe0e5';
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 4);
    ctx.lineTo(cx + 8, cy + 4);
    ctx.lineTo(cx, cy + 19);
    ctx.closePath();
    ctx.fill();
  } else if (actorId === 'sora') {
    ctx.fillStyle = '#d6a456';
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy - 22);
    ctx.lineTo(cx, cy - 38);
    ctx.lineTo(cx + 28, cy - 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Eyes & expression
  ctx.fillStyle = '#1a1719';
  ctx.beginPath();
  ctx.arc(cx - 6, cy - 9, 2.2, 0, Math.PI * 2);
  ctx.arc(cx + 6, cy - 9, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#6c4232';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (actorId === 'kazu') {
    ctx.moveTo(cx - 10, cy - 15);
    ctx.lineTo(cx - 3, cy - 12);
    ctx.moveTo(cx + 10, cy - 15);
    ctx.lineTo(cx + 3, cy - 12);
    ctx.moveTo(cx - 5, cy + 2);
    ctx.quadraticCurveTo(cx, cy - 2, cx + 5, cy + 2);
  } else {
    ctx.moveTo(cx - 5, cy + 1);
    ctx.quadraticCurveTo(cx, cy + 4, cx + 5, cy + 1);
  }
  ctx.stroke();

  ctx.strokeStyle = '#d9b15e';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  ctx.restore();
}

export function getPortraitPalettePreset(actorId) {
  return PORTRAIT_PRESETS[actorId] || PORTRAIT_PRESETS.rin;
}

const PORTRAIT_PRESETS = {
  rin: {
    bgTop: '#243a49',
    bgBottom: '#131b22',
    rimGlow: 'rgba(130, 224, 200, 0.25)',
    garment: '#2c4d66',
    collar: '#d89b49',
    skin: '#ebd0b4',
    hair: '#1a1c24',
  },
  kazu: {
    bgTop: '#3a2b42',
    bgBottom: '#17131c',
    rimGlow: 'rgba(165, 195, 226, 0.22)',
    garment: '#4d3b59',
    collar: '#8f443d',
    skin: '#e0bfa0',
    hair: '#1e1d26',
  },
  matsu: {
    bgTop: '#5b391d',
    bgBottom: '#1e130c',
    rimGlow: 'rgba(255, 196, 98, 0.3)',
    garment: '#7e522c',
    collar: '#e0b965',
    skin: '#dec0a2',
    hair: '#d2d8de',
  },
  toma: {
    bgTop: '#254236',
    bgBottom: '#111b17',
    rimGlow: 'rgba(126, 232, 180, 0.22)',
    garment: '#3e5e48',
    collar: '#c2a457',
    skin: '#e2c2a3',
    hair: '#221f1c',
  },
  saki: {
    bgTop: '#4c2b35',
    bgBottom: '#191216',
    rimGlow: 'rgba(255, 184, 132, 0.22)',
    garment: '#6e3d49',
    collar: '#e2aa5b',
    skin: '#ebd1b8',
    hair: '#1b1920',
  },
  kenji: {
    bgTop: '#2b3d4a',
    bgBottom: '#12181f',
    rimGlow: 'rgba(148, 212, 236, 0.22)',
    garment: '#355166',
    collar: '#9db4bd',
    skin: '#dfc0a4',
    hair: '#25262e',
  },
  hana: {
    bgTop: '#3e4a2b',
    bgBottom: '#151a11',
    rimGlow: 'rgba(218, 238, 152, 0.22)',
    garment: '#586e3b',
    collar: '#ebd28a',
    skin: '#ecd2b8',
    hair: '#241f1c',
  },
  goro: {
    bgTop: '#45352b',
    bgBottom: '#181310',
    rimGlow: 'rgba(235, 168, 108, 0.24)',
    garment: '#5e4739',
    collar: '#b57b45',
    skin: '#d9b594',
    hair: '#2a2725',
  },
  mei: {
    bgTop: '#27424a',
    bgBottom: '#111b1e',
    rimGlow: 'rgba(116, 238, 212, 0.26)',
    garment: '#2b5963',
    collar: '#69e8c3',
    skin: '#edd3ba',
    hair: '#191c24',
  },
  juro: {
    bgTop: '#3b3746',
    bgBottom: '#16151c',
    rimGlow: 'rgba(186, 186, 228, 0.2)',
    garment: '#4a465c',
    collar: '#bfa05e',
    skin: '#dec1a3',
    hair: '#6e737b',
  },
  sora: {
    bgTop: '#4e371b',
    bgBottom: '#171c26',
    rimGlow: 'rgba(255, 206, 98, 0.3)',
    garment: '#e89d28',
    collar: '#1f2b48',
    skin: '#ecd0b4',
    hair: '#191b22',
  },
};
