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
  const [title, caption] = Object.hasOwn(TOP_SCENE_COPY, sceneKey) ? TOP_SCENE_COPY[sceneKey] : [];
  const bell = Math.max(1, state.floodBell || 5);
  const bellWord = bell === 1 ? 'BELL' : 'BELLS';
  const reread = rereadCounter || `RE-READ: ${state.rereadLines || 16} NEW LINES`;
  return {
    left: `RAINLINE · ${title || state.sceneTitle || 'What the Rain Washes'}`,
    right: caption || `MONSOON FLOOD IN ${bell} ${bellWord} · ${reread}`,
  };
}

export function getRainlineScopeFooter() {
  return '22 scenes · 198 hotspots · 66 puzzles solved from the story · 22 villagers remember 96 deeds · 1540 lines to read · 6 endings';
}

export function computeMonsoonSurgeLevel(floodBell) {
  const clamped = Math.max(1, Math.min(5, Number(floodBell) || 5));
  return Number(((6 - clamped) / 5).toFixed(2));
}

export function describeBellAtmosphereNote(floodBell) {
  return BELL_NOTES[Math.max(1, Math.min(5, floodBell || 5))] || BELL_NOTES[5];
}

const TOP_SCENE_COPY = {
  courtyard: ['WHAT THE RAIN WASHES', 'MONSOON FLOOD IN 5 BELLS · RE-READ: 16 NEW LINES'],
  bridge: ['JADE-MIST WATERWHEEL BRIDGE', 'MONSOON FLOOD IN 4 BELLS · RE-READ: 14 NEW LINES'],
  loft: ['GOLDEN HEARTH TEA-SORTING LOFT', 'MONSOON FLOOD IN 3 BELLS · RE-READ: 16 NEW LINES'],
  wharf: ['DAWN RIVER WHARF', 'DAWN HARBOR VERDICT · RE-READ: 6 CHANGED CONTRACTS'],
};

const BELL_NOTES = {
  5: 'First storm bell: gutters overflow along outer cedar eaves.',
  4: 'Second bell: mill-race rises around the stone bridge piers.',
  3: 'Third bell: low river mist swallows the lower drying racks.',
  2: 'Fourth bell: tea-vault timbers groan against the weir surge.',
  1: 'Dawn bell: monsoon clears, leaving carved stone exposed at the wharf.',
};
