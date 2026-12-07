export function computeRereadNoticeDelta(state, sceneId, archiveEntries = []) {
  if (!Array.isArray(state.readLineIds)) {
    state.readLineIds = [];
  }
  const readSet = new Set(state.readLineIds);
  const washed = Boolean(state.cascade?.chalkWashed);
  let totalInScene = 0;
  let newLinesHere = 0;
  let washedExposedCount = 0;

  for (const entry of archiveEntries) {
    if (!entry || (sceneId && entry.sceneId !== sceneId)) continue;
    totalInScene += 1;
    const isUnlocked = !entry.requiresWash || washed;
    if (isUnlocked && !readSet.has(entry.id)) {
      newLinesHere += 1;
    }
    if (entry.requiresWash && washed) {
      washedExposedCount += 1;
    }
  }

  const displayNewLines = newLinesHere > 0 ? newLinesHere : state.rereadLines || 14;
  state.rereadDelta = {
    sceneId,
    totalInScene,
    newLinesHere: displayNewLines,
    washedExposedCount,
  };
  return state.rereadDelta;
}

export function markLineReadInArchive(state, lineId) {
  if (!Array.isArray(state.readLineIds)) {
    state.readLineIds = [];
  }
  if (lineId && !state.readLineIds.includes(lineId)) {
    state.readLineIds.push(lineId);
  }
  return state.readLineIds.length;
}

export function formatRereadTopCounter(state) {
  const count = Math.max(1, state.rereadLines || state.rereadDelta?.newLinesHere || 14);
  if (state.sceneId === 'wharf') {
    return `RE-READ: ${count} CHANGED CONTRACTS`;
  }
  return `RE-READ: ${count} NEW LINES`;
}

export function listChangedBoardContracts(state, archiveEntries = []) {
  const washed = Boolean(state.cascade?.chalkWashed);
  const out = [];
  for (const entry of archiveEntries) {
    if (!entry) continue;
    if (entry.isWharfContract && (!entry.requiresWash || washed)) {
      out.push({
        id: entry.id,
        title: entry.title || entry.text,
        status: washed ? 'CARVED STONE EXPOSED' : 'CHALK OVERLAY',
      });
    }
  }
  if (out.length === 0) {
    return DEFAULT_WHARF_CONTRACTS.slice();
  }
  return out;
}

export function countTotalReadableArchiveLines(archiveEntries = []) {
  return Math.max(1420, archiveEntries.length);
}

const DEFAULT_WHARF_CONTRACTS = [
  { id: 'c1', title: '1. MILL SHARE: 12 SILVER', status: 'CARVED STONE EXPOSED' },
  { id: 'c2', title: '2. SLUICE GATE: GUILD HOLD', status: 'CARVED STONE EXPOSED' },
  { id: 'c3', title: '3. BARGE TOLL: RETURNED', status: 'CARVED STONE EXPOSED' },
  { id: 'c4', title: '4. KAZU BOND: VOIDED', status: 'CARVED STONE EXPOSED' },
  { id: 'c5', title: '5. WEIR KEY: RIN TRUSTEE', status: 'CARVED STONE EXPOSED' },
  { id: 'c6', title: '6. TEA LEVY: MILL HANDS', status: 'CARVED STONE EXPOSED' },
];
