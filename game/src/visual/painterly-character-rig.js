export function drawStorybookCharacterRig(ctx, actorId, x, y, rigState = {}) {
  const scale = Number.isFinite(rigState.scale) ? rigState.scale : 1;
  const facing = rigState.facing === -1 ? -1 : 1;
  const walkPhase = Number.isFinite(rigState.walkPhase) ? rigState.walkPhase : 0;
  const kin = computeWalkRigKinematics(walkPhase, Boolean(rigState.isWalking));

  ctx.save();
  ctx.translate(x, y + kin.bobY);
  ctx.scale(scale * facing, scale);

  ctx.fillStyle = 'rgba(20, 18, 16, 0.32)';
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
  const pose = rigState.pose || 'stride_reach';
  const kneel = pose === 'kneel_inspect';
  const crouchY = kneel ? 22 : 0;
  const stride = kneel ? 0 : kin.stridePx;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#1f1611';
  ctx.lineWidth = 2.1;

  // Geta sandals & pleated indigo hakama
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(kneel ? -18 : -16 - stride * 0.45, -6, 12, 6);
  ctx.fillRect(kneel ? 4 : 4 + stride * 0.45, -6, 12, 6);

  const hakamaGrad = ctx.createLinearGradient(-18, -50 + crouchY, 18, -4);
  hakamaGrad.addColorStop(0, '#2a3d66');
  hakamaGrad.addColorStop(1, '#182440');
  ctx.fillStyle = hakamaGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -48 + crouchY);
  ctx.lineTo(14, -48 + crouchY);
  ctx.lineTo(kneel ? 22 : 19 + stride * 0.35, -6);
  ctx.lineTo(4, -6);
  ctx.lineTo(0, -24 + crouchY * 0.6);
  ctx.lineTo(-4, -6);
  ctx.lineTo(kneel ? -20 : -18 - stride * 0.35, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const capeGrad = ctx.createLinearGradient(-24, -90 + crouchY, 26, -34 + crouchY);
  capeGrad.addColorStop(0, '#ffe284'); capeGrad.addColorStop(0.55, '#efa128'); capeGrad.addColorStop(1, '#b86814');
  ctx.fillStyle = capeGrad;
  ctx.beginPath();
  ctx.moveTo(-12, -88 + crouchY); ctx.lineTo(12, -88 + crouchY);
  ctx.quadraticCurveTo(28, -64 + crouchY, 27, -38 + crouchY);
  ctx.quadraticCurveTo(0, -32 + crouchY, -27, -38 + crouchY);
  ctx.quadraticCurveTo(-25, -64 + crouchY, -12, -88 + crouchY);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 246, 206, 0.78)'; ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-6, -84 + crouchY); ctx.lineTo(-13, -42 + crouchY);
  ctx.moveTo(6, -84 + crouchY); ctx.lineTo(13, -42 + crouchY);
  ctx.stroke();

  ctx.fillStyle = '#f2d4b8'; ctx.strokeStyle = '#241812'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -98 + crouchY, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1b1716';
  ctx.beginPath(); ctx.arc(3.8, -98 + crouchY, 1.8, 0, Math.PI * 2); ctx.arc(-2.4, -98 + crouchY, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6f4b28'; ctx.lineWidth = 1.7;
  ctx.beginPath(); ctx.moveTo(-8, -98 + crouchY); ctx.quadraticCurveTo(0, -84 + crouchY, 8, -98 + crouchY); ctx.stroke();

  const hatGrad = ctx.createLinearGradient(-30, -104 + crouchY, 30, -96 + crouchY);
  hatGrad.addColorStop(0, '#c89549'); hatGrad.addColorStop(0.5, '#f2ca7d'); hatGrad.addColorStop(1, '#a2702d');
  ctx.fillStyle = hatGrad; ctx.strokeStyle = '#24180f'; ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-30, -99 + crouchY); ctx.lineTo(0, -120 + crouchY); ctx.lineTo(30, -99 + crouchY);
  ctx.quadraticCurveTo(0, -93 + crouchY, -30, -99 + crouchY);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  paintSoraPoseArmsAndProp(ctx, pose, crouchY, Boolean(rigState.hookGlow));
}

export function paintVillagerStorybookRig(ctx, actorId, kin, rigState = {}) {
  const style = VILLAGER_PALETTES[actorId] || VILLAGER_PALETTES.rin;
  const robeGrad = ctx.createLinearGradient(-16, -86, 16, -5);
  robeGrad.addColorStop(0, style.top);
  robeGrad.addColorStop(1, style.bottom);
  ctx.strokeStyle = '#1e1612';
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';

  ctx.fillStyle = robeGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -84);
  ctx.lineTo(14, -84);
  ctx.lineTo(20, -5);
  ctx.lineTo(-20, -5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Wide haori sleeves & warm rim-light
  ctx.fillStyle = style.top;
  ctx.beginPath();
  ctx.moveTo(-14, -80);
  ctx.lineTo(-24, -46);
  ctx.lineTo(-13, -44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = style.sash;
  ctx.fillRect(-15, -53, 30, 9);
  if (rigState.soaked) {
    ctx.fillStyle = 'rgba(138, 214, 238, 0.28)';
    ctx.fillRect(-17, -34, 34, 28);
  }

  // Head & facial expression
  ctx.fillStyle = '#ebd0b3';
  ctx.beginPath();
  ctx.arc(0, -95, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = style.hair;
  ctx.beginPath();
  ctx.arc(0, -99, 11, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1a1718';
  ctx.beginPath();
  ctx.arc(-3, -95, 1.5, 0, Math.PI * 2);
  ctx.arc(3.5, -95, 1.5, 0, Math.PI * 2);
  ctx.fill();

  if (actorId === 'rin') {
    ctx.fillStyle = style.hair;
    ctx.beginPath();
    ctx.arc(-5, -109, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f2b850';
    ctx.beginPath();
    ctx.moveTo(-12, -109);
    ctx.lineTo(4, -109);
    ctx.stroke();
    paintHeldProp(ctx, 'ledger');
  } else if (actorId === 'kazu') {
    if (rigState.glaring) {
      ctx.strokeStyle = '#1b1414';
      ctx.beginPath();
      ctx.moveTo(-6, -98);
      ctx.lineTo(-1, -96);
      ctx.moveTo(6, -98);
      ctx.lineTo(2, -96);
      ctx.stroke();
    }
    paintHeldProp(ctx, 'abacus');
  } else if (actorId === 'matsu') {
    ctx.fillStyle = '#dde3e8';
    ctx.beginPath();
    ctx.moveTo(-6, -88);
    ctx.lineTo(6, -88);
    ctx.lineTo(0, -76);
    ctx.closePath();
    ctx.fill();
    paintHeldProp(ctx, 'teabowl');
  }
}

export function computeWalkRigKinematics(walkPhase = 0, isWalking = false) {
  const amp = isWalking ? 1 : 0.22;
  return {
    bobY: Math.sin(walkPhase * 2) * 2.2 * amp,
    stridePx: Math.sin(walkPhase) * 6.5 * amp,
  };
}

function paintSoraPoseArmsAndProp(ctx, pose, crouchY, hookGlow) {
  ctx.save();
  ctx.strokeStyle = '#241812';
  ctx.fillStyle = '#f2d4b8';
  ctx.lineWidth = 2;

  if (pose === 'raise_slab') {
    ctx.strokeStyle = '#ea9d28';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-10, -76);
    ctx.lineTo(-14, -118);
    ctx.moveTo(10, -76);
    ctx.lineTo(14, -118);
    ctx.stroke();
    ctx.fillStyle = '#314952';
    ctx.strokeStyle = '#142024';
    ctx.lineWidth = 2.2;
    ctx.fillRect(-19, -148, 38, 28);
    ctx.strokeRect(-19, -148, 38, 28);
    ctx.strokeStyle = '#6af5c8';
    ctx.beginPath();
    ctx.moveTo(-11, -138);
    ctx.lineTo(11, -138);
    ctx.moveTo(-11, -130);
    ctx.lineTo(8, -130);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const armEndX = pose === 'kneel_inspect' ? 24 : pose === 'closeup_converse' ? 22 : 28;
  const armEndY = pose === 'kneel_inspect' ? -46 : pose === 'closeup_converse' ? -68 : -76;
  ctx.strokeStyle = '#ea9d28';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(10, -76 + crouchY);
  ctx.lineTo(armEndX, armEndY);
  ctx.stroke();
  ctx.fillStyle = '#f2d4b8';
  ctx.beginPath();
  ctx.arc(armEndX, armEndY, 4.2, 0, Math.PI * 2);
  ctx.fill();

  if (pose === 'closeup_converse') {
    ctx.fillStyle = '#e8d7b2';
    ctx.strokeStyle = '#241812';
    ctx.lineWidth = 1.8;
    ctx.fillRect(-20, -68, 12, 16);
    ctx.strokeRect(-20, -68, 12, 16);
  } else {
    ctx.strokeStyle = hookGlow ? '#ffe888' : '#e6bf5a';
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(armEndX - 3, armEndY + 34);
    ctx.lineTo(armEndX + 5, armEndY - 38);
    ctx.arc(armEndX + 10, armEndY - 36, 6, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function paintHeldProp(ctx, prop) {
  ctx.save();
  ctx.strokeStyle = '#1f1611';
  ctx.lineWidth = 1.8;
  if (prop === 'ledger') {
    ctx.fillStyle = '#f5ebd2';
    ctx.fillRect(10, -68, 18, 14);
    ctx.strokeRect(10, -68, 18, 14);
    ctx.strokeStyle = '#5c3c20';
    ctx.beginPath();
    ctx.moveTo(22, -62);
    ctx.lineTo(31, -78);
    ctx.stroke();
  } else if (prop === 'abacus') {
    ctx.fillStyle = '#734a27';
    ctx.fillRect(9, -68, 18, 13);
    ctx.strokeRect(9, -68, 18, 13);
    ctx.fillStyle = '#e6c37a';
    ctx.fillRect(12, -64, 12, 2);
    ctx.fillRect(12, -59, 12, 2);
  } else if (prop === 'teabowl') {
    ctx.fillStyle = '#e7eef0';
    ctx.beginPath();
    ctx.arc(16, -64, 7, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

const VILLAGER_PALETTES = {
  rin: { top: '#3c6384', bottom: '#233b4f', sash: '#d69542', hair: '#181a22' },
  kazu: { top: '#5e4c6e', bottom: '#362d43', sash: '#a84f44', hair: '#1d1c24' },
  matsu: { top: '#8e5e33', bottom: '#58381d', sash: '#e0ba66', hair: '#d8dee4' },
  toma: { top: '#4a6b52', bottom: '#2d4233', sash: '#c9ab5e', hair: '#201e1c' },
  saki: { top: '#784652', bottom: '#46282f', sash: '#e8b262', hair: '#1b1a20' },
};