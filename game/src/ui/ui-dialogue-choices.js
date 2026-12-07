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
    const isActive = i === hoverIndex || i === selectedIndex || Boolean(choice.memoryTag);
    const border = isActive ? '#e3a229' : '#6c4928';

    paintWarmParchmentCard(ctx, r.x, r.y, r.w, r.h, border, isActive ? 3.4 : 2.4);

    const hasTag = Boolean(choice.memoryTag);
    const labelY = hasTag ? r.y + 23 : r.y + r.h * 0.5;
    drawMeasuredCrispText(ctx, choice.label, r.x + 22, labelY, r.w - 44, 20, '#21130a', 'left');

    if (hasTag) {
      paintDockFramePanel(ctx, r.x + 22, r.y + 42, r.w - 44, 24, '#144f3d', '#4fd4aa', 1.6);
      drawMeasuredCrispText(
        ctx,
        choice.memoryTag,
        r.x + 34,
        r.y + 54,
        r.w - 68,
        15,
        '#d9fff2',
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
      x: 68,
      y: 352 + i * 82,
      w: 888,
      h: 72,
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

import { drawMeasuredCrispText, paintDockFramePanel, paintWarmParchmentCard } from '../hud/dock-memory-satchel-ui.js';