export function renderBranchingChoiceCards(
  ctx,
  choices = [],
  rects = [],
  hoverIndex = -1,
  selectedIndex = -1
) {
  const cardRects = Array.isArray(rects) && rects.length >= choices.length
    ? rects
    : buildLoftChoiceRects(choices.length);

  ctx.save();
  for (let i = 0; i < choices.length; i += 1) {
    const choice = choices[i];
    const r = cardRects[i];
    const isActive = i === hoverIndex || i === selectedIndex;
    const fill = isActive ? 'rgba(42, 29, 17, 0.96)' : 'rgba(17, 21, 27, 0.92)';
    const border = isActive ? '#ffd86b' : '#58c4a6';

    paintDockFramePanel(ctx, r.x, r.y, r.w, r.h, fill, border, isActive ? 3 : 2);

    const hasTag = Boolean(choice.memoryTag);
    const labelY = hasTag ? r.y + 21 : r.y + r.h * 0.5;
    drawMeasuredCrispText(ctx, choice.label, r.x + 20, labelY, r.w - 40, 18, '#fff5dc', 'left');

    if (hasTag) {
      drawMeasuredCrispText(
        ctx,
        choice.memoryTag,
        r.x + 26,
        r.y + 44,
        r.w - 52,
        15,
        '#7ef5ce',
        'left'
      );
    }
  }
  ctx.restore();
  return cardRects;
}

export function buildLoftChoiceRects(count = 2) {
  const rects = [];
  for (let i = 0; i < count; i += 1) {
    rects.push({
      x: 78,
      y: 334 + i * 78,
      w: 868,
      h: 64,
    });
  }
  return rects;
}

export function hitTestChoiceCards(rects = [], pointerX = 0, pointerY = 0) {
  for (let i = 0; i < rects.length; i += 1) {
    const r = rects[i];
    if (
      r &&
      pointerX >= r.x &&
      pointerX <= r.x + r.w &&
      pointerY >= r.y &&
      pointerY <= r.y + r.h
    ) {
      return i;
    }
  }
  return -1;
}

import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
