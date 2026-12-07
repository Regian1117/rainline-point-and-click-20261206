export function renderFloatingHotspotPills(ctx, hotspots = [], hoveredId = null, t = 0) {
  if (!Array.isArray(hotspots) || hotspots.length === 0) return [];
  ctx.save();
  ctx.font = '700 16px "Segoe UI", Arial, sans-serif';
  const layouts = computeNonOverlappingPillLayout(
    hotspots,
    (txt) => ctx.measureText(txt).width
  );

  for (let i = 0; i < hotspots.length; i += 1) {
    const spot = hotspots[i];
    const rect = layouts[i];
    const isHovered = hoveredId === spot.id;
    paintTargetCornerBrackets(ctx, spot, isHovered, t);
    paintSingleVerbPill(ctx, rect, isHovered);
  }
  ctx.restore();
  return layouts;
}

export function paintSingleVerbPill(ctx, rect, isHovered = false) {
  if (!rect) return;
  ctx.save();
  const fill = isHovered ? 'rgba(58, 38, 20, 0.96)' : 'rgba(20, 29, 36, 0.93)';
  const stroke = isHovered ? '#ffe074' : '#66d9bb';
  const textColor = isHovered ? '#fff6da' : '#f4faf7';

  drawPillCapsule(ctx, rect.x, rect.y, rect.w, rect.h, 15);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = isHovered ? 2.8 : 2.0;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  drawMeasuredCrispText(
    ctx,
    rect.label,
    rect.x + rect.w * 0.5,
    rect.y + rect.h * 0.5 + 0.5,
    rect.w - 20,
    16,
    textColor,
    'center'
  );
  ctx.restore();
}

function drawPillCapsule(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

import { computeNonOverlappingPillLayout } from '../input/verb-cursor-resolver.js';
import { paintTargetCornerBrackets } from '../art/art-verb-cursors.js';
import { drawMeasuredCrispText } from '../hud/dock-memory-satchel-ui.js';
