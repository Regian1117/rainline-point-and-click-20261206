export function paintTeaWorkshopProps(ctx, propState = {}, lanternStrength = 0.85, t = 0) {
  paintCharcoalBrazierProp(ctx, propState.brazierX || 146, propState.brazierY || 344, t);
  paintWovenTeaBaskets(ctx, propState.basketX || 52, propState.basketY || 318);
  paintStonewareJarsAndRope(ctx, propState.jarsX || 384, propState.jarsY || 336);
  paintBambooRainChuteProp(ctx, propState.chuteX || 562, propState.chuteY || 168, propState.physics || {}, t);
  paintWetFernFronds(ctx, 412, 356, t);
  if (lanternStrength > 0.2) {
    paintRadialLanternBloom(ctx, 146, 336, 118, '#ff9842', 0.34 * lanternStrength);
  }
}

export function paintCharcoalBrazierProp(ctx, x, y, t = 0) {
  ctx.save();
  const emberPulse = 0.82 + Math.sin(t * 4.6) * 0.14;
  paintRadialLanternBloom(ctx, x, y - 6, 94, '#ff7d30', 0.42 * emberPulse);

  const ironGrad = ctx.createLinearGradient(x - 22, y - 8, x + 22, y + 22);
  ironGrad.addColorStop(0, '#3e332e');
  ironGrad.addColorStop(1, '#181413');
  ctx.fillStyle = ironGrad;
  ctx.beginPath();
  ctx.ellipse(x, y + 8, 24, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#120e0d';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = `rgba(255, 132, 48, ${emberPulse.toFixed(2)})`;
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
    { ox: 0, oy: 12, w: 54, h: 36, tint: '#7d562d' },
    { ox: 44, oy: 20, w: 42, h: 28, tint: '#8e6336' },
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
    paintGouacheDabCluster(ctx, x + b.ox + b.w * 0.5, y + b.oy + 2, 16, 5, '#466b47', 4, 13);
  }
  ctx.restore();
}

export function paintBambooRainChuteProp(ctx, x, y, physics = {}, t = 0) {
  const angle = Number.isFinite(physics.chuteAngleRad) ? physics.chuteAngleRad : 0.34;
  const streamW = Number.isFinite(physics.streamWidthPx) ? physics.streamWidthPx : 9;
  const splashR = Number.isFinite(physics.splashRadius) ? physics.splashRadius : 22;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  const chuteGrad = ctx.createLinearGradient(-64, -10, 64, 12);
  chuteGrad.addColorStop(0, '#7c994c');
  chuteGrad.addColorStop(0.5, '#95b45f');
  chuteGrad.addColorStop(1, '#587134');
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

  // Brass sluice pivot pin
  ctx.fillStyle = '#f6c84e';
  ctx.beginPath();
  ctx.arc(0, 0, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Runoff cascade pouring onto awning / stone drain
  ctx.save();
  const streamGrad = ctx.createLinearGradient(x + 52, y + 10, x + 178, y + 195);
  streamGrad.addColorStop(0, 'rgba(182, 240, 250, 0.86)');
  streamGrad.addColorStop(1, 'rgba(122, 206, 226, 0.56)');
  ctx.strokeStyle = streamGrad;
  ctx.lineWidth = streamW;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + 56, y + 14 + Math.sin(t * 5) * 2);
  ctx.quadraticCurveTo(x + 132, y + 66, x + 176, y + 206);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(218, 248, 255, 0.64)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.ellipse(x + 176, y + 210, splashR, splashR * 0.34, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function paintStonewareJarsAndRope(ctx, x, y) {
  ctx.save();
  const jars = [
    { ox: 0, r: 15, h: 32, glaze: '#3c545b' },
    { ox: 26, r: 12, h: 25, glaze: '#5b4332' },
  ];
  for (const j of jars) {
    ctx.fillStyle = j.glaze;
    ctx.beginPath();
    ctx.ellipse(x + j.ox, y, j.r, j.h * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#a3815b';
    ctx.fillRect(x + j.ox - 7, y - j.h * 0.5 - 4, 14, 6);
  }

  ctx.strokeStyle = '#9e7c4c';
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
      [
        { x, y },
        { x: x + i * 11 + sway, y: y - 16 },
        { x: x + i * 19 + sway * 1.4, y: y - 28 + Math.abs(i) * 4 },
      ],
      '#3a7454',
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
