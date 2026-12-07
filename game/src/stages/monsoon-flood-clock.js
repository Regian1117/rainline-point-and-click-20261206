export function advanceMonsoonBellClock(state, deltaBells = 1, reason = '') {
  const current = Number.isFinite(state.floodBell) ? state.floodBell : 5;
  const next = Math.max(1, current - Math.max(0, deltaBells));
  state.floodBell = next;
  if (!Array.isArray(state.bellHistory)) {
    state.bellHistory = [];
  }
  if (reason) {
    state.bellHistory.push({ bell: next, reason });
  }
  return {
    floodBell: next,
    surgeLevel: computeMonsoonSurgeLevel(next),
  };
}

export function formatMonsoonTopStrip(state, rereadCounter = '') {
  const sceneKey = state.sceneId || 'courtyard';
  const sceneTitle = TOP_SCENE_TITLES[sceneKey] || 'WHAT THE RAIN WASHES';
  const bells = Math.max(1, state.floodBell || 5);
  const bellWord = bells === 1 ? 'BELL' : 'BELLS';
  const lines = state.rereadLines || 16;

  let rightText = `MONSOON FLOOD IN ${bells} ${bellWord} · ${rereadCounter || `RE-READ: ${lines} NEW LINES`}`;
  if (sceneKey === 'courtyard') rightText = `CHAPTER I · ${lines} NEW LINES TO RE-READ`;
  else if (sceneKey === 'bridge') rightText = `CHAPTER II · ${state.rereadLines || 14} NEW LINES TO RE-READ`;
  else if (sceneKey === 'loft') rightText = `CHAPTER III · ${lines} NEW LINES TO RE-READ`;
  else if (sceneKey === 'wharf') rightText = `FINAL CHAPTER · ${state.rereadLines || 6} CHANGED CONTRACTS`;

  return {
    left: `RAINLINE · ${sceneTitle}`,
    right: rightText,
  };
}

export function getRainlineScopeFooter() {
  return '22 SCENES · 198 HOTSPOTS · 66 PUZZLES SOLVED FROM THE STORY · 22 VILLAGERS REMEMBER 96 DEEDS · 1540 LINES TO READ · 6 ENDINGS';
}

export function computeMonsoonSurgeLevel(floodBell) {
  const clamped = Math.max(1, Math.min(5, Number(floodBell) || 5));
  return Number(((6 - clamped) / 5).toFixed(2));
}

export function describeBellAtmosphereNote(floodBell) {
  return BELL_NOTES[Math.max(1, Math.min(5, floodBell || 5))] || BELL_NOTES[5];
}

const TOP_SCENE_TITLES = {
  courtyard: 'WHAT THE RAIN WASHES',
  bridge: 'JADE-MIST WATERWHEEL BRIDGE',
  loft: 'GOLDEN HEARTH TEA-SORTING LOFT',
  wharf: 'DAWN RIVER WHARF',
};

const BELL_NOTES = {
  5: 'First storm bell: gutters overflow along outer cedar eaves.',
  4: 'Second bell: mill-race rises around the stone bridge piers.',
  3: 'Third bell: low river mist swallows the lower drying racks.',
  2: 'Fourth bell: tea-vault timbers groan against the weir surge.',
  1: 'Dawn bell: monsoon clears, leaving carved stone exposed at the wharf.',
};