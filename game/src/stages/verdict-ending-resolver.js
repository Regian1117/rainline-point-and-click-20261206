export function evaluateWharfVerdictEnding(state, actionId, endingScripts = {}) {
  if (!state.wharfState) {
    state.wharfState = { proofPresented: false, weirSealed: false, resolvedEnding: null };
  }

  if (actionId === 'present_proof') {
    state.wharfState.proofPresented = true;
    state.dialogue = {
      speaker: 'Clerk Rin',
      portrait: 'rin',
      text: 'Six rewritten contracts gleam in carved emerald along the wharf board—Kazu’s chalk ledger collapses.',
    };
  } else if (actionId === 'seal_weir') {
    state.wharfState.weirSealed = true;
    state.dialogue = {
      speaker: 'Elder Matsu',
      portrait: 'matsu',
      text: 'The brass floodgate settles cleanly. What the rain washed, the river carries to dawn.',
    };
  }

  const branchKey = computeEndingBranchKey(state);
  if (state.wharfState.proofPresented && state.wharfState.weirSealed) {
    state.wharfState.resolvedEnding = branchKey;
  }

  const script = endingScripts[branchKey] || DEFAULT_ENDING_SCRIPTS[branchKey];
  return {
    branchKey,
    readiness: checkVerdictReadiness(state),
    script,
  };
}

export function computeEndingBranchKey(state) {
  const deeds = Array.isArray(state.deeds) ? state.deeds : [];
  const washed = Boolean(state.cascade?.chalkWashed);
  const kazuTrust = state.witnessLog?.kazu?.sentiment || 0;
  const rinTrust = state.witnessLog?.rin?.sentiment || 0;
  const sealed = Boolean(state.wharfState?.weirSealed);

  if (washed && sealed && rinTrust >= 2 && deeds.length >= 6) {
    return 'ending_guild_charter_renewal';
  }
  if (washed && rinTrust >= 2 && deeds.length >= 4) {
    return 'ending_carved_restitution';
  }
  if (washed && kazuTrust <= -3 && deeds.length >= 3) {
    return 'ending_river_exile_verdict';
  }
  if (washed && kazuTrust < 0) {
    return 'ending_flooded_reckoning';
  }
  if (!washed && deeds.length >= 3) {
    return 'ending_quiet_cedar_truce';
  }
  return 'ending_unsealed_drift';
}

export function checkVerdictReadiness(state) {
  const proofPresented = Boolean(state.wharfState?.proofPresented);
  const weirSealed = Boolean(state.wharfState?.weirSealed);
  return {
    proofPresented,
    weirSealed,
    complete: proofPresented && weirSealed,
    remainingSteps: (proofPresented ? 0 : 1) + (weirSealed ? 0 : 1),
  };
}

export function summarizeVerdictOutcome(state, endingScripts = {}) {
  const key = computeEndingBranchKey(state);
  const entry = endingScripts[key] || DEFAULT_ENDING_SCRIPTS[key];
  return {
    key,
    title: entry.title,
    epilogue: entry.epilogue,
    deedsLogged: Array.isArray(state.deeds) ? state.deeds.length : 0,
  };
}

const DEFAULT_ENDING_SCRIPTS = {
  ending_carved_restitution: {
    title: 'Carved Stone Restitution',
    epilogue: 'Guild shares return to the mill-hands as dawn sunlight breaks across the stone wharf.',
  },
  ending_flooded_reckoning: {
    title: 'Storm-Washed Reckoning',
    epilogue: 'Kazu flees upriver before the harbor bell, leaving six carved contracts intact.',
  },
  ending_quiet_cedar_truce: {
    title: 'Dry Eaves Truce',
    epilogue: 'Elder Matsu brokers a quiet ledger audit under cedar shelter.',
  },
  ending_unsealed_drift: {
    title: 'Unsealed Weir Drift',
    epilogue: 'Morning tide carries fragments of chalk downriver before the board is settled.',
  },
  ending_guild_charter_renewal: {
    title: 'Guild Charter Renewal',
    epilogue: 'Every valley witness countersigns the clean twelve-silver tea charter at sunrise.',
  },
  ending_river_exile_verdict: {
    title: 'River Exile Verdict',
    epilogue: 'Kazu surrenders his harbor barge key as Clerk Rin posts the carved mill verdict.',
  },
};
