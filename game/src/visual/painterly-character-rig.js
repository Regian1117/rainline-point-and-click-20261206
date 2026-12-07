export function drawStorybookCharacterRig(ctx, actorId, x, y, rigState = {}) {
  const scale = Number.isFinite(rigState.scale) ? rigState.scale : 1;
  const facing = rigState.facing === -1 ? -1 : 1;
  const phase = Number.isFinite(rigState.walkPhase) ? rigState.walkPhase : 0;
  const kin = computeWalkRigKinematics(phase, Boolean(rigState.isWalking));
  ctx.save();
  ctx.translate(x, y + kin.bobY);
  ctx.scale(scale * facing, scale);
  const groundY = 2 - kin.bobY;
  const clear = 'rgba(58, 53, 56, 0)';
  const puddle = wash(ctx, 0, groundY - 8, 0, groundY + 8, clear, 'rgba(58, 53, 56, 0.17)', clear);
  oval(ctx, 0, groundY, 32, 8, 0, puddle);
  oval(ctx, -1, groundY - 1, 23, 3.5, 0, 'rgba(18, 16, 16, 0.28)');
  if (actorId === 'sora') paintSoraStorybookRig(ctx, kin, rigState);
  else paintVillagerStorybookRig(ctx, actorId, kin, rigState);
  ctx.restore();
}

export function paintSoraStorybookRig(ctx, kin, rigState = {}) {
  const pose = rigState.pose || 'stride_reach';
  const crouch = pose === 'kneel_inspect' ? 22 : 0;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = 'round';
  for (const side of [-1, 1]) paintHakamaLeg(ctx, side, crouch, kin.stridePx);
  ctx.translate(0, crouch);
  const cape = wash(ctx, -22, -89, 25, -35, '#ffe894', '#d9871f', '#99530c');
  path(ctx, 'M -12 -88 C -23 -87 -29 -76 -28 -64 Q -29 -49 -32 -39 C -18 -31 15 -32 28 -39 Q 23 -50 24 -62 C 25 -76 19 -88 10 -89 Z', cape, INK);
  path(ctx, 'M 10 -78 Q 15 -60 25 -40 Q 15 -35 9 -38 Q 11 -54 10 -78 Z', '#99530c');
  path(ctx, 'M -26 -44 Q -15 -37 0 -38 M -19 -75 Q -23 -65 -23 -55 M -24 -72 Q -22 -81 -15 -84', null, '#ffe894', 1);
  path(ctx, 'M -14 -89 C -20 -98 -11 -105 2 -105 C 15 -105 19 -96 16 -87 Q 10 -76 -2 -76 Q -10 -79 -14 -89 Z', '#c47a28', INK);
  path(ctx, 'M -15 -88 Q -4 -79 14 -88 C 13 -78 5 -73 -7 -75 Q -14 -77 -17 -82 Z', '#2b4368', INK);
  path(ctx, 'M -13 -83 Q -5 -76 7 -80', null, '#91a6b6', 1);
  paintFace(ctx, 1, -93, 12.5, 13, 'sora');
  path(ctx, 'M -10 -95 Q -8 -85 2 -82 Q 10 -86 13 -95 M 2 -82 Q 6 -78 4 -75', null, '#6b4420', 1.1);
  const straw = wash(ctx, -20, -116, 23, -100, '#ffe4a2', '#c58e45', '#865928');
  path(ctx, 'M -32 -103 C -19 -108 -11 -121 -1 -122 C 9 -123 15 -110 31 -103 Q 8 -96 -32 -103 Z', straw, INK, 1.7);
  path(ctx, 'M -24 -106 Q -1 -102 23 -106 M -17 -110 Q -1 -108 16 -110 M -11 -115 Q -1 -111 10 -115 M -6 -119 Q -1 -117 4 -119', null, '#815a31', 0.65);
  path(ctx, 'M -21 -108 Q -11 -114 -6 -119 M -28 -103 Q -6 -100 10 -102', null, '#fff1b9', 1);
  ctx.translate(0, -crouch);
  paintSoraPoseArmsAndProp(ctx, pose, crouch, Boolean(rigState.hookGlow));
  ctx.restore();
}

export function paintVillagerStorybookRig(ctx, actorId, kin, rigState = {}) {
  const style = VILLAGER_PALETTES[actorId] || VILLAGER_PALETTES.rin;
  const merchant = actorId === 'kazu';
  const holding = actorId === 'rin' || merchant || actorId === 'matsu';
  ctx.save();
  ctx.lineJoin = ctx.lineCap = 'round';
  if (merchant) ctx.scale(1.13, 1);
  paintGeta(ctx, -9 - kin.stridePx * 0.35, 0, -1);
  paintGeta(ctx, 9 + kin.stridePx * 0.35, 0, 1);
  const cloth = wash(ctx, -20, -85, 20, -5, style.top, style.bottom);
  path(ctx, 'M -8 -87 C -19 -88 -26 -80 -24 -68 Q -22 -54 -15 -47 C -14 -29 -18 -18 -24 -7 Q -12 0 0 -6 Q 14 0 23 -7 C 18 -17 13 -35 15 -47 Q 23 -56 24 -70 C 24 -81 16 -88 8 -87 Z', cloth, INK, 1.6);
  path(ctx, 'M 2 -60 C 6 -40 5 -20 15 -7 Q 9 -5 3 -8 C -3 -23 3 -40 2 -60 Z', style.bottom);
  path(ctx, 'M -9 -39 Q -10 -20 -16 -11 M -17 -8 Q -10 -5 -5 -8', null, style.top, 1.1);
  if (rigState.soaked) {
    path(ctx, 'M -19 -22 Q -5 -27 1 -17 Q 9 -23 19 -16 L 22 -9 Q 9 -2 0 -7 Q -12 -1 -22 -8 Z', 'rgba(98, 151, 163, 0.24)');
  }
  path(ctx, 'M -11 -87 Q -9 -78 7 -66 L 2 -61 Q -13 -69 -17 -83 Z', '#fff0d2', style.bottom, 0.8);
  path(ctx, 'M 7 -87 Q 9 -81 16 -83 Q 13 -72 -6 -60 L -9 -65 Q 4 -75 7 -87 Z', '#f6e5c6', style.bottom, 0.8);
  path(ctx, 'M 9 -84 Q 10 -78 -7 -63', null, style.trim, 2.3);
  if (merchant) oval(ctx, 1, -70, 3.2, 2, -0.4, '#e7b364', '#725126');
  path(ctx, 'M 12 -49 Q 22 -52 23 -46 C 27 -40 17 -37 24 -30 Q 12 -33 15 -42 Q 10 -41 10 -46 Z', style.trim, INK, 1);
  path(ctx, 'M -16 -53 C -6 -50 7 -54 16 -53 Q 18 -48 16 -45 C 7 -48 -6 -42 -16 -46 Z', style.sash, INK, 1);
  path(ctx, 'M -14 -50 Q -5 -47 13 -51', null, style.trim, 0.9);
  const [handX, handY] = holding ? [13, -59] : [25, -52];
  for (const side of [-1, 1]) {
    paintDrapedSleeve(ctx, side * 17, -79, side * handX, handY, style.top, style.bottom);
    paintHand(ctx, side * handX, handY, side);
  }
  paintVillagerProp(ctx, actorId);
  paintFace(ctx, 0, -98, merchant ? 13 : 11.5, 14, actorId, rigState.glaring);
  paintVillagerHair(ctx, actorId, style.hair);
  ctx.restore();
}

export function computeWalkRigKinematics(walkPhase = 0, isWalking = false) {
  const amp = isWalking ? 1 : 0.22;
  return { bobY: Math.sin(walkPhase * 2) * 2.2 * amp, stridePx: Math.sin(walkPhase) * 6.5 * amp };
}

function paintHakamaLeg(ctx, side, crouch, stride) {
  ctx.save();
  ctx.scale(side, 1);
  const hem = 13 + (crouch ? 3 : stride * 0.6);
  const footY = crouch ? 0 : -Math.max(0, stride * side) * 0.35;
  const waist = -52 + crouch;
  paintGeta(ctx, hem - 1, footY, 1);
  const silhouette = `M -2 ${waist} Q 6 ${waist - 3} 13 ${waist}
    Q 14 ${waist + 17} ${hem + 9} ${footY - 7} Q ${hem + 3} ${footY - 3} ${hem - 9} ${footY - 7}
    Q ${hem - 7} ${waist + 17} -2 ${waist} Z`;
  path(ctx, silhouette, wash(ctx, 3, waist, hem + 9, -6, '#597393', '#283c62', '#192640'), INK, 1.45);
  ctx.beginPath();
  ctx.moveTo(6, waist + 4);
  ctx.quadraticCurveTo(9, waist + 21, hem - 2, footY - 8);
  ctx.moveTo(10, waist + 7);
  ctx.quadraticCurveTo(12, waist + 20, hem + 4, footY - 8);
  path(ctx, null, null, '#192742', 1.25);
  ctx.restore();
}
function paintGeta(ctx, x, y, side) {
  ctx.save();
  ctx.transform(side, 0, 0, 1, x, y);
  oval(ctx, 0, -6, 6, 3.3, -0.14, '#e4cfb0');
  path(ctx, 'M -8 -5 Q 0 -3 6 -6 Q 10 -5 8 -2 Q 1 1 -8 -1 Q -10 -3 -8 -5 Z', '#89603c', INK, 1);
  path(ctx, 'M -6 -1 Q -4 2 -2 0 M 4 -1 Q 6 1 7 -2 M -5 -5 Q -1 -5 0 -9 Q 1 -7 4 -6', null, '#493126', 1.25);
  ctx.restore();
}
function paintFace(ctx, x, y, rx, ry, actorId, glaring = false) {
  ctx.save();
  ctx.translate(x, y);
  oval(ctx, 0, 0, rx, ry, -0.08, wash(ctx, -8, -10, 9, 12, '#fff0cd', '#efc39b', '#cc8e71'), INK);
  oval(ctx, -7, 3, 3.6, 2.4, -0.15, 'rgba(184, 83, 73, 0.26)');
  oval(ctx, 7, 3, 3.6, 2.4, 0.15, 'rgba(184, 83, 73, 0.26)');
  const elder = actorId === 'matsu';
  const brows = actorId === 'kazu' || actorId === 'sora'
    ? 'M -9 -6 Q -6 -7 -2 -4 M 2 -4 Q 6 -7 9 -6' : 'M -9 -5 Q -6 -8 -2 -6 M 2 -6 Q 5 -8 8 -5';
  path(ctx, brows, null, elder ? '#796858' : INK, glaring ? 1.9 : 1.2);
  for (const side of [-1, 1]) {
    oval(ctx, side * 5, -0.5, elder ? 2.05 : 1.65, elder ? 0.85 : 1.75, side * -0.2, '#2c2320');
    oval(ctx, side * 5 + 0.5, -1.1, 0.5, 0.45, 0, '#fff8e2');
  }
  path(ctx, 'M 0 1 Q 3 4 0 5', null, '#9d634c', 0.85);
  path(ctx, actorId === 'kazu' ? 'M -3 9 Q 0 6 4 8' : 'M -3 8 Q 0 10 3 8', null, '#7e4538', 1.05);
  if (elder) path(ctx, 'M -10 1 Q -9 3 -7 4 M 10 1 Q 9 3 7 4', null, '#9b6e58', 0.75);
  ctx.restore();
}

function paintVillagerHair(ctx, actorId, color) {
  if (actorId === 'rin') oval(ctx, -5, -117, 7.5, 6, -0.35, '#2b2933', INK);
  path(ctx, VILLAGER_HAIR[actorId] || VILLAGER_HAIR.toma, color, INK, 1.15);
  if (actorId === 'rin') {
    path(ctx, 'M -11 -119 Q -6 -125 -2 -119 M -10 -108 Q -7 -113 -2 -112 M 1 -111 Q 6 -111 9 -107', null, '#666071', 0.9);
    path(ctx, 'M -13 -116 Q -7 -120 1 -116 M -11 -117 L -12 -114 M -7 -118 L -8 -114 M -3 -118 L -4 -115', null, '#f7c66d', 1.3);
  } else if (actorId === 'matsu') {
    path(ctx, 'M -7 -89 Q 0 -82 7 -89 C 7 -81 2 -76 -1 -73 Q -7 -77 -9 -85 Z', '#e4e2d8', '#9c8b7a', 0.8);
    path(ctx, 'M 0 -113 Q -5 -111 -9 -103 M 1 -113 Q 8 -111 10 -103 M -3 -83 Q -1 -79 -1 -77', null, '#fff6df', 1);
  } else if (actorId === 'kazu') {
    path(ctx, 'M -10 -108 Q -6 -114 4 -115 M -6 -106 Q 1 -109 9 -110', null, '#85808a', 0.95);
  }
}

function paintSoraPoseArmsAndProp(ctx, pose, crouchY, hookGlow) {
  const raised = pose === 'raise_slab';
  const talking = pose === 'closeup_converse';
  const left = raised ? [-15, -121] : talking ? [-27, -69] : [-22, -52 + crouchY];
  const right = raised ? [15, -121] : talking ? [29, -69] : [31, crouchY ? -46 : -76];
  paintDrapedSleeve(ctx, -17, -81 + crouchY, ...left, '#eab65a', '#97511c');
  paintDrapedSleeve(ctx, 16, -81 + crouchY, ...right, '#ffd47a', '#aa5b1d');
  if (raised) {
    const glow = ctx.createRadialGradient(0, -135, 5, 0, -135, 30);
    glow.addColorStop(0, 'rgba(114, 246, 174, 0.44)');
    glow.addColorStop(1, 'rgba(114, 246, 174, 0)');
    oval(ctx, 0, -135, 30, 28, 0, glow);
    path(ctx, 'M -18 -144 Q -9 -149 6 -147 L 18 -145 Q 21 -135 17 -122 L 7 -119 Q -6 -121 -17 -119 Q -21 -130 -18 -144 Z', wash(ctx, -17, -146, 16, -120, '#8ee2b9', '#285a50'), INK, 1.5);
    path(ctx, 'M -13 -141 Q -6 -145 13 -142 L 14 -125 Q 5 -121 -13 -124 Z M -9 -133 L -5 -138 L -1 -133 L -5 -129 Z M 3 -138 L 10 -138 M 3 -134 L 11 -134 M 3 -130 L 8 -130', null, '#b6ffcb', 1);
  } else if (!talking) {
    ctx.translate(...right);
    const hook = 'M -3 25 Q 0 6 3 -17 C 4 -30 21 -28 19 -19 Q 18 -16 15 -15';
    path(ctx, hook, null, '#4b2d16', 4.4);
    path(ctx, hook, null, hookGlow ? '#ffd970' : '#d7a451', 2.7);
    path(ctx, 'M 3 -13 Q 4 -25 11 -25 Q 17 -26 18 -21 M -1 7 L -3 22', null, '#fff2bc', 0.9);
    ctx.translate(-right[0], -right[1]);
  }
  paintHand(ctx, ...left, -1);
  paintHand(ctx, ...right, 1);
}

function paintDrapedSleeve(ctx, x, y, cuffX, cuffY, light, shade) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(cuffY - y, cuffX - x));
  const length = Math.hypot(cuffX - x, cuffY - y);
  ctx.beginPath();
  ctx.moveTo(-4, -5);
  ctx.bezierCurveTo(length * 0.25, -9, length * 0.66, -2, length, -6);
  ctx.quadraticCurveTo(length + 3, 0, length, 6);
  ctx.quadraticCurveTo(length * 0.6, 11, 1, 8);
  ctx.quadraticCurveTo(-7, 6, -4, -5);
  path(ctx, null, wash(ctx, 0, -7, length * 0.65, 9, light, shade), INK, 1.25);
  ctx.beginPath();
  ctx.moveTo(length * 0.25, 5);
  ctx.quadraticCurveTo(length * 0.7, 7, length - 2, 2);
  path(ctx, null, null, shade);
  ctx.restore();
}
function paintHand(ctx, x, y, side) {
  ctx.save();
  ctx.transform(side, 0, 0, 1, x, y);
  path(ctx, 'M -4 -3 Q -2 -5 0 -2 Q 2 -4 4 -3 C 8 -1 6 4 3 5 Q -1 6 -4 2 Z', '#edbd93', '#693e2b', 0.9);
  path(ctx, 'M 1 0 Q 4 1 5 0 M 1 2 Q 3 3 5 2', null, '#ae7154', 0.65);
  ctx.restore();
}
function paintVillagerProp(ctx, actorId) {
  if (actorId === 'rin') {
    path(ctx, 'M -15 -66 Q -7 -68 0 -63 Q 7 -71 15 -69 L 14 -55 Q 6 -56 1 -51 Q -7 -55 -13 -53 Z', '#fbefcf', '#6b4a2d');
    path(ctx, 'M 0 -63 L 1 -52 M -11 -63 Q -6 -64 -3 -61 M -10 -60 Q -6 -61 -2 -58 M 4 -63 L 10 -66 M 4 -60 L 10 -63', null, '#9d7850', 0.85);
    path(ctx, 'M 12 -57 L 20 -73', null, '#322822', 1.5);
  } else if (actorId === 'kazu') {
    ctx.save();
    ctx.translate(0, -59);
    ctx.rotate(-0.18);
    path(ctx, 'M -13 -7 Q 0 -8 13 -7 Q 16 0 13 7 Q 0 8 -13 7 Q -15 1 -13 -7 Z', '#92623b', '#563516', 1.6);
    path(ctx, 'M -8 -5 V 5 M -4 -5 V 5 M 0 -5 V 5 M 4 -5 V 5 M 8 -5 V 5', null, '#452b21', 0.75);
    for (const rod of [-8, -4, 0, 4, 8]) {
      oval(ctx, rod, -2, 1.6, 1.4, 0, '#deb276');
      oval(ctx, rod, 3 - Math.abs(rod) / 8, 1.6, 1.4, 0, '#d29250');
    }
    ctx.restore();
  } else if (actorId === 'matsu') {
    path(ctx, 'M -13 -62 Q -11 -50 0 -50 Q 11 -50 13 -62 Z', wash(ctx, -6, -63, 8, -50, '#b9dbb9', '#5b8a77'), '#355c4e');
    oval(ctx, 0, -62, 13, 3, 0, '#789f82', '#d5dfb0');
    path(ctx, 'M -5 -66 C -13 -71 3 -74 -5 -80 M 4 -66 C 12 -73 -2 -76 6 -82', null, 'rgba(255, 246, 215, 0.66)', 1.35);
  }
}

function path(ctx, data, fill, ink, width = 1.35) {
  const contour = data ? [new Path2D(data)] : [];
  if (fill) { ctx.fillStyle = fill; ctx.fill(...contour); }
  if (ink) { ctx.strokeStyle = ink; ctx.lineWidth = width; ctx.stroke(...contour); }
}
function oval(ctx, x, y, rx, ry, tilt, color, ink) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, tilt, 0, Math.PI * 2);
  path(ctx, null, color, ink, 1.2);
}
function wash(ctx, x1, y1, x2, y2, light, shade, deep) {
  const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  gradient.addColorStop(0, light);
  gradient.addColorStop(deep ? 0.57 : 1, shade);
  if (deep) gradient.addColorStop(1, deep);
  return gradient;
}
const INK = '#36261e';
const VILLAGER_PALETTES = {
  rin: { top: '#527c93', bottom: '#263e53', sash: '#c7884a', trim: '#f0c882', hair: '#282731' },
  kazu: { top: '#776173', bottom: '#3e3045', sash: '#a64d40', trim: '#c85b4b', hair: '#37343d' },
  matsu: { top: '#ad7e4d', bottom: '#5e3b25', sash: '#ad7a40', trim: '#e8bc68', hair: '#d1cfc8' },
  toma: { top: '#6c8765', bottom: '#344c3c', sash: '#b49a60', trim: '#e2cc88', hair: '#302b26' },
  saki: { top: '#9b6170', bottom: '#542f3c', sash: '#bb8758', trim: '#f5cf93', hair: '#332631' },
};
const VILLAGER_HAIR = {
  rin: 'M -10 -91 C -17 -100 -13 -114 -4 -115 Q 7 -120 12 -108 Q 15 -102 10 -93 Q 9 -106 0 -110 Q -3 -105 -10 -102 Q -13 -98 -10 -91 Z',
  kazu: 'M -12 -93 Q -17 -105 -10 -112 Q -4 -117 10 -115 Q 8 -112 14 -110 Q 12 -103 12 -94 L 8 -104 Q 4 -109 -7 -104 Z',
  matsu: 'M -11 -90 C -17 -94 -16 -107 -10 -112 Q -6 -117 0 -113 Q 7 -117 12 -109 Q 17 -102 11 -91 L 9 -101 Q 6 -109 0 -111 Q -7 -107 -9 -101 Z',
  toma: 'M -12 -94 Q -16 -101 -11 -108 C -9 -118 4 -115 10 -110 Q 15 -106 10 -96 Q 9 -106 5 -108 Q -1 -103 -9 -103 Z',
  saki: 'M -11 -88 Q -17 -94 -14 -105 C -13 -113 -5 -117 5 -114 Q 15 -113 13 -102 Q 15 -95 12 -89 Q 8 -90 9 -102 Q 7 -109 2 -111 Q -2 -104 -9 -102 Z',
};
