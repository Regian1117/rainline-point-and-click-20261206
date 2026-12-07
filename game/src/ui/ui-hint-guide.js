export function renderHintGuideCallout(ctx, state, hintText = '') {
  if (!state.hintVisible && !hintText) return;
  const text = hintText || selectContextualProverbHint(state);
  if (!text) return;

  ctx.save();
  paintDockFramePanel(ctx, 164, 418, 696, 58, 'rgba(14, 24, 29, 0.95)', '#ffd466', 2.4);
  drawMeasuredCrispText(ctx, 'STORY PROVERB GUIDE', 512, 434, 650, 12, '#7ef2ce', 'center');
  drawMeasuredCrispText(ctx, text, 512, 456, 660, 15, '#fff3cf', 'center');
  ctx.restore();
}

export function selectContextualProverbHint(state) {
  const sceneId = state.sceneId || 'courtyard';
  if (sceneId === 'courtyard') {
    return state.cascade?.chalkWashed
      ? SCENE_PROVERB_BANK.courtyard_washed
      : SCENE_PROVERB_BANK.courtyard_dry;
  }
  return SCENE_PROVERB_BANK[sceneId] || SCENE_PROVERB_BANK.courtyard_dry;
}

export function formatProverbGuideBadge(state) {
  const solved = Array.isArray(state.solvedPuzzles) ? state.solvedPuzzles.length : 0;
  return `Proverbs Decoded: ${solved}/66`;
}

const SCENE_PROVERB_BANK = {
  courtyard_dry:
    'Eaves Proverb: Brass pin locks the bamboo spout—divert storm runoff onto Broker Kazu’s awning.',
  courtyard_washed:
    'Eaves Proverb: Carved stone remains legible in rain; inspect the glowing wall and talk to Kazu.',
  bridge:
    'Bridge Note: Match the emerald contract on the stone abutment to Kazu’s witness cue.',
  loft:
    'Hearth Counsel: Elder Matsu trusts carved stone deeds remembered before the 3rd flood bell.',
  wharf:
    'Dawn Wharf: Present the Carved Proof at the Guild Board, then Seal the Weir floodgate.',
};

import { drawMeasuredCrispText, paintDockFramePanel } from '../hud/dock-memory-satchel-ui.js';
