export function persistOrRestoreLedger(mode, state, storage = null) {
  const store = storage || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  if (mode === 'save') {
    const payload = serializeLedgerSnapshot(state);
    if (store && typeof store.setItem === 'function') {
      try {
        store.setItem(LEDGER_STORAGE_KEY, payload);
      } catch {
        return { ok: false, mode, bytes: payload.length };
      }
    }
    return { ok: true, mode, bytes: payload.length };
  }

  if (mode === 'restore') {
    if (!store || typeof store.getItem !== 'function') {
      return { ok: false, mode, restored: false };
    }
    try {
      const raw = store.getItem(LEDGER_STORAGE_KEY);
      if (!raw) return { ok: false, mode, restored: false };
      const parsed = hydrateLedgerSnapshot(raw, state);
      return { ok: Boolean(parsed), mode, restored: Boolean(parsed) };
    } catch {
      return { ok: false, mode, restored: false };
    }
  }

  if (mode === 'clear') {
    clearPersistedLedger(store);
    return { ok: true, mode };
  }

  return { ok: false, mode };
}

export function serializeLedgerSnapshot(state) {
  const snapshot = {
    version: 1,
    sceneId: state.sceneId || 'courtyard',
    floodBell: state.floodBell || 5,
    rereadLines: state.rereadLines || 14,
    selectedSlot: state.selectedSlot || 0,
    cascade: {
      chuteTilted: Boolean(state.cascade?.chuteTilted),
      pinSnapped: Boolean(state.cascade?.pinSnapped),
      chalkWashed: Boolean(state.cascade?.chalkWashed),
      washProgress: Number(state.cascade?.washProgress || 0),
      kazuRetreated: Boolean(state.cascade?.kazuRetreated),
    },
    deeds: Array.isArray(state.deeds) ? state.deeds.slice(0, 68) : [],
    solvedPuzzles: Array.isArray(state.solvedPuzzles) ? state.solvedPuzzles.slice(0, 60) : [],
    readLineIds: Array.isArray(state.readLineIds) ? state.readLineIds.slice(0, 1500) : [],
    witnessLog: state.witnessLog || {},
  };
  return JSON.stringify(snapshot);
}

export function hydrateLedgerSnapshot(rawJson, targetState) {
  if (typeof rawJson !== 'string' || !targetState) return null;
  const parsed = JSON.parse(rawJson);
  if (!parsed || parsed.version !== 1) return null;

  targetState.sceneId = parsed.sceneId || targetState.sceneId;
  targetState.floodBell = Number(parsed.floodBell) || targetState.floodBell;
  targetState.rereadLines = Number(parsed.rereadLines) || targetState.rereadLines;
  targetState.selectedSlot = Number(parsed.selectedSlot) || 0;

  if (parsed.cascade && targetState.cascade) {
    Object.assign(targetState.cascade, parsed.cascade);
  }
  if (Array.isArray(parsed.deeds)) {
    targetState.deeds = parsed.deeds;
  }
  if (Array.isArray(parsed.solvedPuzzles)) {
    targetState.solvedPuzzles = parsed.solvedPuzzles;
  }
  if (Array.isArray(parsed.readLineIds)) {
    targetState.readLineIds = parsed.readLineIds;
  }
  if (parsed.witnessLog && typeof parsed.witnessLog === 'object') {
    targetState.witnessLog = parsed.witnessLog;
  }
  return targetState;
}

export function clearPersistedLedger(storage = null) {
  const store = storage || (typeof globalThis !== 'undefined' ? globalThis.localStorage : null);
  if (store && typeof store.removeItem === 'function') {
    try {
      store.removeItem(LEDGER_STORAGE_KEY);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

const LEDGER_STORAGE_KEY = 'rainline_v1_ledger_snapshot';
