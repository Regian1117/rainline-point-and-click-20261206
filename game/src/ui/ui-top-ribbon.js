export function renderTopFramingRibbon(ctx, topCopy = {}, storyRibbon = '') {
  ctx.save();
  ctx.fillStyle = '#0d1319';
  ctx.fillRect(0, 0, 1024, 32);

  ctx.strokeStyle = '#7c6238';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 31);
  ctx.lineTo(1024, 31);
  ctx.stroke();

  const leftLabel = topCopy.left || 'RAINLINE · WHAT THE RAIN WASHES';
  const rightLabel = topCopy.right || 'MONSOON FLOOD IN 5 BELLS · RE-READ: 14 NEW LINES';
  drawMeasuredCrispText(ctx, leftLabel, 16, 16, 440, 17, '#ffe296', 'left');
  drawMeasuredCrispText(ctx, rightLabel, 1008, 16, 530, 16, '#90eed2', 'right');

  if (storyRibbon) {
    paintStoryAnswerBanner(ctx, storyRibbon, 512, 54);
  }
  ctx.restore();
}

export function paintStoryAnswerBanner(ctx, ribbonText, centerX = 512, centerY = 54) {
  if (!ribbonText) return;
  ctx.save();
  ctx.font = '700 16px "Segoe UI", Arial, sans-serif';
  const measured = Math.ceil(ctx.measureText(ribbonText).width);
  const w = Math.min(680, Math.max(280, measured + 36));
  const h = 30;
  const x = Math.max(16, Math.min(1008 - w, centerX - w * 0.5));
  const y = centerY - h * 0.5;

  paintDockFramePanel(ctx, x, y, w, h, 'rgba(13, 25, 29, 0.94)', '#5ee0ba', 2.2);
  drawMeasuredCrispText(ctx, ribbonText, x + w * 0.5, centerY, w - 24, 15, '#e8fff7', 'center');
  ctx.restore();
}

export function paintSceneTransitionToast(ctx, labelText, progress = 0) {
  if (!labelText || progress <= 0) return;
  ctx.save();
  const alpha = Math.max(0, Math.min(1, progress));
  ctx.globalAlpha = alpha;
  paintDockFramePanel(ctx, 312, 92, 400, 34, 'rgba(18, 16, 14, 0.92)', '#ffd66e', 2.2);
  drawMeasuredCrispText(ctx, labelText, 512, 109, 376, 16, '#fff2cf', 'center');
  ctx.restore();
}

import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
