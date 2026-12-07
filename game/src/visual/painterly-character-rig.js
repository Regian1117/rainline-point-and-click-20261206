export function drawStorybookCharacterRig(ctx, actorId, x, y, rigState = {}) {
  const scale = Number.isFinite(rigState.scale) ? rigState.scale : 1;
  const facing = rigState.facing === -1 ? -1 : 1;
  const walkPhase = Number.isFinite(rigState.walkPhase) ? rigState.walkPhase : 0;
  const kin = computeWalkRigKinematics(walkPhase, Boolean(rigState.isWalking));

  ctx.save();
  ctx.translate(x, y + kin.bobY);
  ctx.scale(scale * facing, scale);

  ctx.fillStyle = 'rgba(10, 14, 20, 0.38)';
  ctx.beginPath();
  ctx.ellipse(0, 2 - kin.bobY, 28, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  if (actorId === 'sora') {
    paintSoraStorybookRig(ctx, kin, rigState);
  } else {
    paintVillagerStorybookRig(ctx, actorId, kin, rigState);
  }
  ctx.restore();
}

export function paintSoraStorybookRig(ctx, kin, rigState = {}) {
  const stride = kin.stridePx;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Geta sandals & dark indigo hakama pleats
  ctx.fillStyle = '#4e331e';
  ctx.fillRect(-15 - stride * 0.4, -6, 12, 6);
  ctx.fillRect(3 + stride * 0.4, -6, 12, 6);

  const hakamaGrad = ctx.createLinearGradient(-18, -48, 18, -4);
  hakamaGrad.addColorStop(0, '#233254');
  hakamaGrad.addColorStop(1, '#141d32');
  ctx.fillStyle = hakamaGrad;
  ctx.strokeStyle = '#12151f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-15, -48);
  ctx.lineTo(15, -48);
  ctx.lineTo(19 + stride * 0.35, -6);
  ctx.lineTo(3, -6);
  ctx.lineTo(0, -28);
  ctx.lineTo(-4, -6);
  ctx.lineTo(-18 - stride * 0.35, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Pleated oiled-paper ochre shoulder cape with rain sheen
  const capeGrad = ctx.createLinearGradient(-22, -90, 24, -36);
  capeGrad.addColorStop(0, '#ffd974');
  capeGrad.addColorStop(0.55, '#eb9f28');
  capeGrad.addColorStop(1, '#b86c14');
  ctx.fillStyle = capeGrad;
  ctx.beginPath();
  ctx.moveTo(-12, -88);
  ctx.lineTo(12, -88);
  ctx.quadraticCurveTo(26, -64, 27, -40);
  ctx.quadraticCurveTo(0, -34, -26, -40);
  ctx.quadraticCurveTo(-24, -64, -12, -88);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Specular wet sheen fold highlights along cape pleats
  ctx.strokeStyle = 'rgba(255, 244, 198, 0.72)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-5, -83);
  ctx.lineTo(-12, -43);
  ctx.moveTo(6, -83);
  ctx.lineTo(13, -43);
  ctx.stroke();

  // Face & eyes beneath woven hat shadow
  ctx.fillStyle = '#ecd0b4';
  ctx.strokeStyle = '#1d1612';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -97, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1b1817';
  ctx.beginPath();
  ctx.arc(3.5, -97, 1.8, 0, Math.PI * 2);
  ctx.arc(-2.5, -97, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Chin cord and conical woven sedge hat
  ctx.strokeStyle = '#6c4928';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-8, -98);
  ctx.quadraticCurveTo(0, -84, 8, -98);
  ctx.stroke();

  const hatGrad = ctx.createLinearGradient(-28, -104, 28, -96);
  hatGrad.addColorStop(0, '#c69348');
  hatGrad.addColorStop(0.5, '#efc67a');
  hatGrad.addColorStop(1, '#9e6d2c');
  ctx.fillStyle = hatGrad;
  ctx.strokeStyle = '#24180f';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-29, -98);
  ctx.lineTo(0, -118);
  ctx.lineTo(29, -98);
  ctx.quadraticCurveTo(0, -92, -29, -98);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tall brass sluice hook
  ctx.strokeStyle = rigState.hookGlow ? '#ffe688' : '#e4bd5c';
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(17, -8);
  ctx.lineTo(25, -112);
  ctx.arc(29, -108, 6.5, Math.PI, 0);
  ctx.stroke();
}

export function paintVillagerStorybookRig(ctx, actorId, kin, rigState = {}) {
  const style = VILLAGER_PALETTES[actorId] || VILLAGER_PALETTES.rin;
  const robeGrad = ctx.createLinearGradient(-16, -84, 16, -6);
  robeGrad.addColorStop(0, style.top);
  robeGrad.addColorStop(1, style.bottom);

  ctx.strokeStyle = '#181414';
  ctx.lineWidth = 2.2;
  ctx.fillStyle = robeGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -82);
  ctx.lineTo(14, -82);
  ctx.lineTo(19, -5);
  ctx.lineTo(-19, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = style.sash;
  ctx.fillRect(-15, -52, 30, 8);

  if (rigState.soaked) {
    ctx.fillStyle = 'rgba(130, 206, 232, 0.25)';
    ctx.fillRect(-16, -34, 32, 28);
  }

  ctx.fillStyle = '#e5c4a7';
  ctx.beginPath();
  ctx.arc(0, -94, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = style.hair;
  ctx.beginPath();
  ctx.arc(0, -98, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  if (actorId === 'rin') {
    ctx.beginPath();
    ctx.arc(-5, -108, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (rigState.glaring) {
    ctx.strokeStyle = '#1b1414';
    ctx.beginPath();
    ctx.moveTo(-7, -97);
    ctx.lineTo(-2, -94);
    ctx.moveTo(7, -97);
    ctx.lineTo(2, -94);
    ctx.stroke();
  }

  if (actorId === 'matsu') {
    ctx.fillStyle = '#d4dbe2';
    ctx.beginPath();
    ctx.moveTo(-6, -87);
    ctx.lineTo(6, -87);
    ctx.lineTo(0, -76);
    ctx.closePath();
    ctx.fill();
  }
}

export function computeWalkRigKinematics(walkPhase = 0, isWalking = false) {
  const amp = isWalking ? 1 : 0.22;
  return {
    bobY: Math.sin(walkPhase * 2) * 2.4 * amp,
    stridePx: Math.sin(walkPhase) * 6.5 * amp,
  };
}

const VILLAGER_PALETTES = {
  rin: { top: '#315370', bottom: '#1d3245', sash: '#c9883b', hair: '#181a22' },
  kazu: { top: '#534361', bottom: '#2f273a', sash: '#944a40', hair: '#1d1c24' },
  matsu: { top: '#7f542d', bottom: '#4d311a', sash: '#d6b05c', hair: '#d2d8de' },
  toma: { top: '#435e4a', bottom: '#26382b', sash: '#bfa258', hair: '#201e1c' },
  saki: { top: '#6d3e49', bottom: '#3e232a', sash: '#e0a958', hair: '#1b1a20' },
};
