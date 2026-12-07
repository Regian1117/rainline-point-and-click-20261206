export function paintStorybookVillagerPortrait(ctx, actorId, x, y, w = 72, h = 72) {
  const preset = getPortraitPalettePreset(actorId);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(w / 76, h / 76);
  ctx.beginPath();
  ctx.roundRect(0, 0, 76, 76, 12);
  ctx.fillStyle = '#2b1a17';
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(3, 3, 70, 70, 9);
  ctx.clip();

  const background = ctx.createLinearGradient(0, 3, 0, 73);
  background.addColorStop(0, preset.bgTop);
  background.addColorStop(1, preset.bgBottom);
  ctx.fillStyle = background;
  ctx.fillRect(3, 3, 70, 70);
  const halo = ctx.createRadialGradient(37, 30, 5, 37, 30, 40);
  halo.addColorStop(0, '#ffda96');
  halo.addColorStop(0.55, preset.rimGlow);
  halo.addColorStop(1, '#ffb75300');
  ctx.fillStyle = halo;
  ctx.fillRect(3, 3, 70, 70);

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#301e1c';
  const robe = new Path2D('M 4 75 Q 8 59 29 54 Q 38 61 48 54 Q 67 58 73 75 Z');
  ctx.fillStyle = preset.garment;
  ctx.fill(robe);
  ctx.stroke(robe);
  const neck = ctx.createLinearGradient(0, 48, 0, 64);
  neck.addColorStop(0, '#885744');
  neck.addColorStop(1, preset.skin);
  ctx.fillStyle = neck;
  ctx.fill(new Path2D('M 31 47 Q 32 55 27 57 Q 33 66 39 68 Q 45 62 50 57 Q 44 55 45 47 Z'));
  ctx.fillStyle = preset.collar;
  ctx.fill(new Path2D('M 24 56 Q 30 62 42 70 L 35 76 Q 24 67 20 58 Z M 48 55 Q 45 66 30 75 L 40 76 Q 50 68 54 57 Z'));
  ctx.strokeStyle = '#fff0c052';
  ctx.stroke(new Path2D('M 23 58 Q 29 67 36 70 M 50 57 Q 46 69 36 74 M 13 69 Q 16 64 21 64 M 57 63 Q 64 66 67 71'));

  const hair = new Path2D('M 18 44 Q 13 23 26 16 Q 36 8 49 14 Q 64 18 59 43 Q 56 54 50 57 L 25 56 Q 20 52 18 44 Z');
  ctx.fillStyle = preset.hair;
  ctx.fill(hair);
  const faceShade = ctx.createRadialGradient(32, 31, 5, 38, 38, 22);
  faceShade.addColorStop(0, '#ffe7c8');
  faceShade.addColorStop(0.63, preset.skin);
  faceShade.addColorStop(1, '#bc8267');
  ctx.fillStyle = faceShade;
  const face = new Path2D('M 22 35 Q 20 26 29 22 Q 40 17 53 25 Q 57 30 54 42 Q 52 51 44 55 Q 39 59 34 56 Q 24 52 22 44 Q 17 43 18 38 Q 19 34 22 35 Z');
  ctx.fill(face);
  ctx.strokeStyle = '#623e31';
  ctx.stroke(face);
  const blush = new Path2D();
  blush.ellipse(27, 44, 4.6, 2.5, -0.12, 0, Math.PI * 2);
  blush.moveTo(53.26, 44.51);
  blush.ellipse(49, 44, 4.3, 2.5, 0.12, 0, Math.PI * 2);
  ctx.fillStyle = '#d975624c';
  ctx.fill(blush);
  ctx.strokeStyle = '#a56450';
  ctx.stroke(new Path2D('M 38 39 Q 35 45 39 45'));

  paintPortraitHair(ctx, actorId, preset.hair);
  const browY = actorId === 'kazu' ? 34 : 32;
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(38 + side * 8, 0);
    ctx.scale(side, 1);
    const outerBrow = actorId === 'kazu' ? 28 : 32;
    const browArch = { rin: 27, kazu: 29, matsu: 27, sora: 30 }[actorId] ?? 29;
    ctx.strokeStyle = actorId === 'matsu' ? '#ffefd9' : '#51342d';
    ctx.lineWidth = actorId === 'matsu' ? 2.2 : 1.5;
    ctx.stroke(new Path2D(`M -4 ${browY} Q 0 ${browArch} 4 ${outerBrow}`));
    const upperLid = 'M -4.4 38 Q 0 33.5 4.7 37.6';
    ctx.fillStyle = '#fff1d7';
    ctx.fill(new Path2D(`${upperLid} Q 0 41.8 -4.4 38 Z`));
    ctx.fillStyle = '#623f28';
    ctx.beginPath();
    ctx.arc(-0.3, 37.6, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#33201f';
    ctx.lineWidth = 1.25;
    ctx.stroke(new Path2D(upperLid));
    ctx.fillStyle = '#fff9ed';
    ctx.beginPath();
    ctx.arc(-0.9, 36.9, 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.strokeStyle = '#874a42';
  const mouthCurve = actorId === 'kazu' ? 46.5 : actorId === 'sora' ? 51 : 53;
  ctx.stroke(new Path2D(`M 34 49 Q 38 ${mouthCurve} 43 49`));
  ctx.beginPath();
  ctx.roundRect(3.65, 3.65, 68.7, 68.7, 8.35);
  ctx.strokeStyle = '#f2c972';
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.restore();
}

function paintPortraitHair(ctx, actorId, hairColor) {
  ctx.fillStyle = hairColor;
  ctx.strokeStyle = '#6a505040';
  ctx.fill(new Path2D('M 18 38 Q 15 25 25 18 Q 38 9 51 17 Q 59 21 57 36 Q 53 26 47 23 Q 40 29 24 30 L 21 39 Z'));
  if (actorId === 'sora') {
    const straw = ctx.createLinearGradient(0, 7, 0, 27);
    straw.addColorStop(0, '#ffe0a0');
    straw.addColorStop(1, '#aa6f39');
    ctx.fillStyle = straw;
    ctx.strokeStyle = '#79502d';
    const hat = new Path2D('M 10 27 Q 18 19 36 9 Q 39 7 42 11 Q 58 20 67 26 Q 41 31 10 27 Z');
    ctx.fill(hat);
    ctx.stroke(hat);
    for (const rib of [19, 27, 36, 46, 57]) {
      ctx.stroke(new Path2D(`M 39 11 Q ${rib} 19 ${rib} 26`));
    }
  } else if (actorId === 'rin') {
    ctx.beginPath();
    ctx.ellipse(38, 15, 10, 7, -0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#eebc61';
    ctx.stroke(new Path2D('M 26 15 Q 39 15 49 10'));
  } else if (actorId === 'matsu') {
    ctx.fillStyle = '#f2ede0';
    ctx.fill(new Path2D('M 26 47 Q 30 49 35 48 L 33 51 Q 39 54 44 50 L 41 48 Q 47 49 51 46 Q 50 56 40 61 Q 29 57 26 47 Z'));
  }
  ctx.strokeStyle = actorId === 'matsu' ? '#7c7c8c92' : '#b470555c';
  if (actorId !== 'sora') {
    ctx.stroke(new Path2D('M 22 28 Q 27 17 45 18 M 24 26 Q 33 25 44 20 M 48 19 Q 55 21 55 29'));
  }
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
