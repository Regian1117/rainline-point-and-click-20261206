export function paintTeaWorkshopProps(ctx, propState = {}, lanternStrength = 0.9, t = 0) {
  paintCharcoalBrazierProp(ctx, propState.brazierX || 268, propState.brazierY || 368, t);
  paintWovenTeaBaskets(ctx, propState.basketX || 24, propState.basketY || 344);
  paintStonewareJarsAndRope(ctx, propState.jarsX || 412, propState.jarsY || 362);
  paintBambooRainChuteProp(ctx, propState.chuteX || 486, propState.chuteY || 196, propState.physics || {}, t);
  paintWetFernFronds(ctx, 492, 392, t);
  if (lanternStrength > 0.2) {
    paintRadialLanternBloom(ctx, propState.brazierX || 268, (propState.brazierY || 368) - 8, 128, '#ff9842', 0.36 * lanternStrength);
  }
}

export function paintCharcoalBrazierProp(ctx, x, y, t = 0) {
  ctx.save();
  const emberPulse = 0.84 + Math.sin(t * 4.6) * 0.14;
  paintRadialLanternBloom(ctx, x, y - 6, 98, '#ff7d30', 0.44 * emberPulse);

  const ironGrad = ctx.createLinearGradient(x - 22, y - 8, x + 22, y + 22);
  ironGrad.addColorStop(0, '#4c3e37');
  ironGrad.addColorStop(1, '#221c1a');
  ctx.fillStyle = ironGrad;
  ctx.beginPath();
  ctx.ellipse(x, y + 8, 24, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#14100f';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = `rgba(255, 142, 54, ${emberPulse.toFixed(2)})`;
  ctx.beginPath();
  ctx.ellipse(x, y - 1, 15, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2d241f';
  ctx.fillRect(x - 16, y + 18, 6, 8);
  ctx.fillRect(x + 10, y + 18, 6, 8);
  ctx.restore();
}

export function paintWovenTeaBaskets(ctx, x, y) {
  ctx.save();
  const baskets = [
    { ox: 0, oy: 12, w: 56, h: 38, tint: '#966939' },
    { ox: 46, oy: 20, w: 44, h: 30, tint: '#aa7843' },
  ];
  for (const b of baskets) {
    ctx.fillStyle = b.tint;
    ctx.fillRect(x + b.ox, y + b.oy, b.w, b.h);
    ctx.strokeStyle = '#2b1b0e';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + b.ox, y + b.oy, b.w, b.h);
    for (let row = 6; row < b.h; row += 7) {
      ctx.beginPath();
      ctx.moveTo(x + b.ox, y + b.oy + row);
      ctx.lineTo(x + b.ox + b.w, y + b.oy + row);
      ctx.stroke();
    }
    paintGouacheDabCluster(ctx, x + b.ox + b.w * 0.5, y + b.oy + 2, 18, 5, '#558754', 4, 13);
  }
  ctx.restore();
}

export function paintBambooRainChuteProp(ctx, x, y, physics = {}, t = 0) {
  const angle = Number.isFinite(physics.chuteAngleRad) ? physics.chuteAngleRad : 0.34;
  const streamW = Number.isFinite(physics.streamWidthPx) ? physics.streamWidthPx : 10;
  const splashR = Number.isFinite(physics.splashRadius) ? physics.splashRadius : 24;

  // Carved timber bracket & hemp lashing physically anchoring chute to cedar eave
  ctx.save();
  ctx.fillStyle = '#633c20';
  ctx.strokeStyle = '#21130b';
  ctx.lineWidth = 2;
  ctx.fillRect(x - 42, y - 16, 16, 26);
  ctx.strokeRect(x - 42, y - 16, 16, 26);

  ctx.translate(x, y);
  ctx.rotate(angle);
  const chuteGrad = ctx.createLinearGradient(-64, -11, 64, 12);
  chuteGrad.addColorStop(0, '#8aad56');
  chuteGrad.addColorStop(0.5, '#a4c76a');
  chuteGrad.addColorStop(1, '#637f39');
  ctx.fillStyle = chuteGrad;
  ctx.fillRect(-66, -11, 132, 22);
  ctx.strokeStyle = '#1f2b12';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(-66, -11, 132, 22);

  for (const nodeX of [-30, 26]) {
    ctx.beginPath();
    ctx.moveTo(nodeX, -11);
    ctx.lineTo(nodeX, 11);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffe066';
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Lively foaming runoff stream pouring onto boundary wall AND Kazu's wet crates
  ctx.save();
  const streamGrad = ctx.createLinearGradient(x + 52, y + 12, x + 236, y + 158);
  streamGrad.addColorStop(0, 'rgba(210, 248, 255, 0.92)');
  streamGrad.addColorStop(1, 'rgba(130, 212, 236, 0.72)');
  ctx.strokeStyle = streamGrad;
  ctx.lineWidth = streamW;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 54, y + 14 + Math.sin(t * 5) * 2);
  ctx.quadraticCurveTo(x + 152, y + 48, x + 238, y + 154);
  ctx.stroke();

  // Secondary wash arc splashing the mossy tax-boundary wall
  ctx.lineWidth = streamW * 0.65;
  ctx.beginPath();
  ctx.moveTo(x + 54, y + 16);
  ctx.quadraticCurveTo(x + 92, y + 48, x + 108, y + 114);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(232, 252, 255, 0.78)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(x + 238, y + 158, splashR, splashR * 0.34, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function paintStonewareJarsAndRope(ctx, x, y) {
  ctx.save();
  const jars = [
    { ox: 0, r: 15, h: 32, glaze: '#49666e' },
    { ox: 26, r: 12, h: 25, glaze: '#75563f' },
  ];
  for (const j of jars) {
    ctx.fillStyle = j.glaze;
    ctx.beginPath();
    ctx.ellipse(x + j.ox, y, j.r, j.h * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1b1512';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#bfa074';
    ctx.fillRect(x + j.ox - 7, y - j.h * 0.5 - 4, 14, 6);
  }
  ctx.strokeStyle = '#b48f56';
  ctx.lineWidth = 3.2;
  for (let ring = 0; ring < 3; ring += 1) {
    ctx.beginPath();
    ctx.ellipse(x + 48, y + 10 - ring * 4, 15, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

function paintWetFernFronds(ctx, x, y, t) {
  ctx.save();
  const sway = Math.sin(t * 2.1) * 3;
  for (let i = -2; i <= 2; i += 1) {
    strokeInkContourPath(
      ctx,
      [{ x, y }, { x: x + i * 11 + sway, y: y - 16 }, { x: x + i * 19 + sway * 1.4, y: y - 28 + Math.abs(i) * 4 }],
      '#468a62',
      2.6,
      false
    );
  }
  ctx.restore();
}

import {
  paintGouacheDabCluster,
  strokeInkContourPath,
  paintRadialLanternBloom,
} from '../visual/watercolor-brush-engine.js';