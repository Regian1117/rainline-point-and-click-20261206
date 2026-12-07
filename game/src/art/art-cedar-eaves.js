export function paintCedarEavesArchitecture(ctx, eavesConfig = {}, lanternGlow = 0.92, t = 0) {
  const pivotX = eavesConfig.pivotX || 552;
  const edgeX = eavesConfig.edgeX || 448;
  const edgeY = eavesConfig.edgeY || 206;
  const crestX = eavesConfig.crestX ?? pivotX;
  const roofBendX = eavesConfig.crestX == null ? pivotX - 38 : crestX + (edgeX - crestX) * 0.45;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 169, edgeX - 18, 219);
  ctx.clip();
  paintWatercolorWashLayer(
    ctx,
    { x: 0, y: 32, w: edgeX - 18, h: 356 },
    ['#684327', '#865732', '#4c301c'],
    eavesConfig.seed || 5
  );
  ctx.restore();
  paintShojiVaultDoorway(ctx, 18, 214, 92, 188, lanternGlow);

  ctx.save();
  // Warm interior timber planks behind eaves shelter
  ctx.fillStyle = '#5f3a20';
  ctx.fillRect(114, 212, edgeX - 134, 178);
  ctx.strokeStyle = 'rgba(34, 18, 10, 0.45)';
  ctx.lineWidth = 1.6;
  for (let x = 136; x < edgeX - 24; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 212);
    ctx.lineTo(x, 388);
    ctx.stroke();
  }

  // Sweeping curved dark-cedar tiled roof overhang
  const roofGrad = ctx.createLinearGradient(0, 32, pivotX, edgeY);
  roofGrad.addColorStop(0, '#59646a');
  roofGrad.addColorStop(0.55, '#40484d');
  roofGrad.addColorStop(1, '#332c2e');
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.lineTo(crestX, 32);
  ctx.quadraticCurveTo(roofBendX, edgeY - 26, edgeX, edgeY);
  ctx.quadraticCurveTo(edgeX * 0.55, edgeY + 10, 0, 174);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.strokeStyle = '#261d20';
  ctx.lineWidth = 2.8;
  ctx.stroke();
  ctx.clip();
  paintOverlappingRoofTiles(ctx, Math.max(crestX, pivotX, edgeX), edgeY);
  ctx.restore();

  paintExposedTimberRafters(ctx, pivotX, edgeX, edgeY);
  strokeInkContourPath(
    ctx,
    [{ x: 0, y: 177 }, { x: edgeX * 0.55, y: edgeY + 3 }, { x: edgeX, y: edgeY }],
    '#1e120b',
    3.2,
    false
  );
  paintHangingTeaLantern(ctx, 176, 214, lanternGlow, t);
  paintHangingTeaLantern(ctx, 384, 224, lanternGlow, t + 1.4);
  ctx.save();
  ctx.scale(1, 0.26);
  paintRadialLanternBloom(ctx, 74, 402 / 0.26, 122, '#ffc475', 0.34 * lanternGlow);
  paintRadialLanternBloom(ctx, 189, 402 / 0.26, 132, '#f7a851', 0.19 * lanternGlow);
  ctx.restore();
  ctx.restore();
}

function paintOverlappingRoofTiles(ctx, width, edgeY) {
  for (let row = 6; row >= 0; row -= 1) {
    const y = 43 + row * 23;
    const tile = ctx.createLinearGradient(0, y - 20, 0, y + 21);
    tile.addColorStop(0, '#313039');
    tile.addColorStop(0.56, '#59646d');
    tile.addColorStop(0.83, '#84939d');
    tile.addColorStop(1, '#47484c');
    for (let x = -20 + (row % 2) * 13; x <= width; x += 28) {
      const hem = y + (edgeY - 174) * 0.55 * Math.max(0, x) / width + Math.sin(x * 0.015) * 4;
      ctx.beginPath();
      ctx.moveTo(x - 2, hem - 24);
      ctx.lineTo(x + 25, hem - 23);
      ctx.quadraticCurveTo(x + 29, hem - 9, x + 28, hem);
      ctx.quadraticCurveTo(x + 14, hem + 12, x, hem);
      ctx.closePath();
      ctx.fillStyle = tile;
      ctx.fill();
      ctx.strokeStyle = '#251f26';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#b6d2dd80';
      ctx.stroke(new Path2D(`M ${x + 3} ${hem - 2} q 9 7 20 3`));
    }
  }
}

export function paintExposedTimberRafters(ctx, pivotX, edgeX, edgeY) {
  ctx.save();
  for (let i = 0; i < 6; i += 1) {
    const frac = (i + 0.45) / 6;
    const rx = edgeX * frac;
    const ry = 174 + (edgeY - 174) * frac;
    ctx.fillStyle = '#996436';
    ctx.fillRect(rx - 8, ry - 2, 16, 22);
    ctx.strokeStyle = '#28170d';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(rx - 8, ry - 2, 16, 22);
    ctx.fillStyle = '#3b2518';
    ctx.beginPath();
    ctx.arc(rx, ry - 3, 7, Math.PI, 0);
    ctx.fill();
  }

  // Carved timber eaves bracket corbel & upright cedar post
  ctx.fillStyle = '#6b4223';
  ctx.fillRect(edgeX - 42, 198, 24, 192);
  ctx.strokeStyle = '#24140b';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(edgeX - 42, 198, 24, 192);
  ctx.beginPath();
  ctx.moveTo(edgeX - 18, 238);
  ctx.lineTo(edgeX + 18, 206);
  ctx.lineTo(edgeX - 18, 206);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Left upright cedar pillar
  ctx.fillStyle = '#5c381f';
  ctx.fillRect(114, 172, 20, 218);
  ctx.strokeRect(114, 172, 20, 218);
  ctx.strokeStyle = '#c78e515c';
  ctx.lineWidth = 1.4;
  for (const post of [118, edgeX - 38]) {
    ctx.stroke(new Path2D(`M ${post} 223 q 5 28 1 67 t 2 90 M ${post + 8} 240 q -4 22 0 44 t -2 65 M ${post + 5} 298 q -6 12 0 19 q 5 -6 0 -19`));
  }
  const gutter = new Path2D(`M -6 175 Q ${edgeX * 0.55} ${edgeY + 14} ${edgeX + 7} ${edgeY + 2}`);
  ctx.lineCap = 'round';
  for (const [width, color] of [[13, '#352119'], [9, '#ab7645'], [3, '#e3a55b']]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(gutter);
  }
  ctx.strokeStyle = '#493724';
  ctx.lineWidth = 1.7;
  for (let i = 1; i < 8; i += 1) {
    const u = i / 8;
    const gx = -6 * (1 - u) ** 2 + edgeX * 1.1 * u * (1 - u) + (edgeX + 7) * u ** 2;
    const gy = 175 * (1 - u) ** 2 + 2 * (edgeY + 14) * u * (1 - u) + (edgeY + 2) * u ** 2;
    ctx.stroke(new Path2D(`M ${gx - 1} ${gy - 4} q 4 4 1 8`));
  }
  ctx.restore();
}

export function paintShojiVaultDoorway(ctx, x, y, w, h, glowStrength = 0.9) {
  ctx.save();
  const roomGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  roomGrad.addColorStop(0, '#fff1c3');
  roomGrad.addColorStop(0.58, '#efb66b');
  roomGrad.addColorStop(1, '#ac662d');
  ctx.fillStyle = roomGrad;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#95502d60';
  ctx.lineWidth = 1;
  ctx.stroke(new Path2D(`M ${x + w / 3} ${y} v ${h} M ${x + w * 2 / 3} ${y} v ${h}`));

  // Warm interior shelves with tea jars and sealed caddies
  for (let row = 1; row <= 3; row += 1) {
    const sy = y + row * Math.round(h / 4);
    ctx.fillStyle = '#5a3418';
    ctx.fillRect(x + 4, sy, w - 8, 6);
    ctx.fillStyle = '#3f6368';
    ctx.fillRect(x + 12, sy - 18, 16, 18);
    ctx.fillStyle = '#b9412e';
    ctx.fillRect(x + 36, sy - 15, 18, 15);
    ctx.fillStyle = '#e6c88a';
    ctx.fillRect(x + 62, sy - 14, 16, 14);
  }

  // Indigo noren cloth curtain tucked across top doorway
  ctx.fillStyle = '#273c56';
  ctx.fillRect(x + 2, y + 2, w / 2 - 4, 30);
  ctx.fillRect(x + w / 2 + 2, y + 2, w / 2 - 4, 30);
  ctx.strokeStyle = '#3a2212';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);
  paintRadialLanternBloom(ctx, x + w * 0.5, y + h * 0.45, 118, '#ffbe58', 0.42 * glowStrength);
  ctx.restore();
}

export function paintHangingTeaLantern(ctx, x, y, glow = 0.9, t = 0) {
  const sway = Math.sin(t * 1.9) * 2.2;
  const lx = x + sway;
  paintRadialLanternBloom(ctx, lx, y + 8, 195, '#ffbe52', 0.52 * glow);

  ctx.save();
  ctx.strokeStyle = '#22150e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x, y - 34);
  ctx.lineTo(lx, y - 18);
  ctx.stroke();

  const bodyGrad = ctx.createRadialGradient(lx - 4, y - 4, 3, lx, y, 24);
  bodyGrad.addColorStop(0, '#fff2ba');
  bodyGrad.addColorStop(0.55, '#ff9838');
  bodyGrad.addColorStop(1, '#c43123');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(lx, y, 16, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(72, 24, 14, 0.52)';
  ctx.lineWidth = 1.2;
  for (const ry of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.moveTo(lx - 14, y + ry);
    ctx.lineTo(lx + 14, y + ry);
    ctx.stroke();
  }

  ctx.fillStyle = '#f2c14e';
  ctx.fillRect(lx - 13, y - 3, 26, 6);
  ctx.fillStyle = '#241810';
  ctx.fillRect(lx - 10, y - 24, 20, 5);
  ctx.fillRect(lx - 9, y + 19, 18, 5);
  ctx.strokeStyle = '#c43123';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(lx, y + 24);
  ctx.lineTo(lx + sway * 0.4, y + 36);
  ctx.stroke();
  ctx.restore();
}

import {
  paintWatercolorWashLayer,
  strokeInkContourPath,
  paintRadialLanternBloom,
} from '../visual/watercolor-brush-engine.js';
