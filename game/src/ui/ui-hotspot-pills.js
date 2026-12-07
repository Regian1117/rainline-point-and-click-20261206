export function renderFloatingHotspotPills(ctx, hotspots = [], hoveredId = null, t = 0) {
  if (!Array.isArray(hotspots) || hotspots.length === 0) return [];
  ctx.save();
  ctx.font = '700 14.5px "Segoe UI", Arial, sans-serif';
  const layouts = computeNonOverlappingPillLayout(
    hotspots,
    (txt) => ctx.measureText(txt).width
  );

  for (let i = 0; i < hotspots.length; i += 1) {
    const spot = hotspots[i];
    const rect = layouts[i];
    rect.h = PILL_HEIGHT;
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
  const fill = isHovered ? 'rgba(42, 26, 14, 0.94)' : 'rgba(16, 24, 30, 0.88)';
  const stroke = isHovered ? '#ffe074' : '#78d4b8';
  const textColor = isHovered ? '#fff6da' : '#f4f2e6';

  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, PILL_HEIGHT, 14);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = isHovered ? 2.4 : 1.8;
  ctx.strokeStyle = stroke;
  ctx.stroke();

  drawMeasuredCrispText(
    ctx,
    rect.label,
    rect.x + rect.w * 0.5,
    rect.y + PILL_HEIGHT * 0.5,
    rect.w - 20,
    14.5,
    textColor,
    'center'
  );
  ctx.restore();
}

const PILL_HEIGHT = 28;

import { computeNonOverlappingPillLayout } from '../input/verb-cursor-resolver.js';
import { paintTargetCornerBrackets } from '../art/art-verb-cursors.js';
import { drawMeasuredCrispText } from '../hud/dock-memory-satchel-ui.js';
