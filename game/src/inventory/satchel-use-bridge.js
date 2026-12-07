export function applySatchelItemToHotspot(state, hotspotId, mode = 'left', handlers = {}) {
  const hotspots = Array.isArray(state.hotspots) ? state.hotspots : [];
  const spot = hotspots.find((h) => h.id === hotspotId);
  if (!spot) {
    return { handled: false, reason: 'hotspot_not_found' };
  }

  if (mode === 'right') {
    state.dialogue = {
      speaker: `Inspect · ${spot.title || spot.pill}`,
      portrait: spot.portrait || state.dialogue?.portrait || 'rin',
      text: spot.inspectText || 'Rainwater beads along weathered cedar and carved stone.',
    };
    return { handled: true, mode: 'inspect', hotspotId };
  }

  const equipped = getActiveSatchelItem(state);
  if (typeof handlers.onCustomInteraction === 'function') {
    const customResult = handlers.onCustomInteraction(state, spot, equipped);
    if (customResult && customResult.handled) {
      return customResult;
    }
  }

  if (spot.id === 'use_chute' && typeof handlers.onTriggerChute === 'function') {
    if (equipped && equipped.id === 'brass_pin') {
      return { handled: true, mode: 'cascade', result: handlers.onTriggerChute(state) };
    }
    if (typeof handlers.onUndoChute === 'function') {
      return { handled: true, mode: 'blocked', result: handlers.onUndoChute(state) };
    }
  }

  state.dialogue = {
    speaker: spot.speaker || spot.title || 'Inspector Sora',
    portrait: spot.portrait || state.dialogue?.portrait || 'rin',
    text: spot.useText || spot.inspectText || 'Nothing shifts further without fresh rain.',
  };
  return {
    handled: true,
    mode: 'dialogue',
    hotspotId,
    equippedId: equipped ? equipped.id : null,
  };
}

export function selectSatchelSlotIndex(state, slotIndex) {
  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  const item = satchel[slotIndex];
  if (!item) {
    return null;
  }
  state.selectedSlot = slotIndex;
  state.dialogue = {
    speaker: `Equipped · ${item.name}`,
    portrait: state.dialogue?.portrait || 'rin',
    text: `${item.name}: ${item.useHint || item.inspectText}`,
  };
  return item;
}

export function cycleActiveSatchelSlot(state, step = 1) {
  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  const filledCount = satchel.filter(Boolean).length;
  if (filledCount === 0) return null;
  const nextIndex = ((state.selectedSlot || 0) + step + filledCount) % filledCount;
  return selectSatchelSlotIndex(state, nextIndex);
}

export function readSatchelItemInspection(state, slotIndex) {
  const item = Array.isArray(state.satchel) ? state.satchel[slotIndex] : null;
  if (!item) return null;
  state.dialogue = {
    speaker: `Inspect · ${item.name}`,
    portrait: state.dialogue?.portrait || 'rin',
    text: item.inspectText || 'Hand-crafted guild instrument kept dry beneath Sora’s cape.',
  };
  return item;
}

export function getActiveSatchelItem(state) {
  const satchel = Array.isArray(state.satchel) ? state.satchel : [];
  return satchel[state.selectedSlot] || null;
}

export function grantSatchelItemIfMissing(state, itemDef) {
  if (!itemDef || !itemDef.id) return false;
  if (!Array.isArray(state.satchel)) state.satchel = [];
  if (state.satchel.some((x) => x && x.id === itemDef.id)) {
    return false;
  }
  const emptyIdx = state.satchel.findIndex((x) => !x);
  if (emptyIdx >= 0) {
    state.satchel[emptyIdx] = itemDef;
    return true;
  }
  if (state.satchel.length < 4) {
    state.satchel.push(itemDef);
    return true;
  }
  return false;
}
