export function triggerBambooChuteCascade(state, options = {}) {
  if (!state.cascade) {
    state.cascade = {};
  }
  if (state.cascade.pinSnapped && !options.forceReplay) {
    return attemptUndoBambooChute(state);
  }

  const bellAtTrigger = Math.max(1, state.floodBell || 5);
  state.cascade.chuteTilted = true;
  state.cascade.pinSnapped = true;
  state.cascade.chalkWashed = true;
  state.cascade.washProgress = 1.0;
  state.cascade.kazuRetreated = true;
  state.cascade.vaultUnlocked = true;
  state.cascade.triggerBell = bellAtTrigger;

  if (!Array.isArray(state.pendingEvents)) {
    state.pendingEvents = [];
  }
  state.pendingEvents.push(
    {
      type: 'witness',
      actorId: 'kazu',
      channel: 'SAW',
      deedId: 'diverted_storm_spout',
      note: 'diverted spout',
      sentiment: -2,
    },
    {
      type: 'witness',
      actorId: 'rin',
      channel: 'SAW',
      deedId: 'washed_kazu_crates',
      note: 'spout',
      sentiment: 2,
    },
    {
      type: 'witness',
      actorId: 'matsu',
      channel: 'HEARD',
      deedId: 'pin_notch_snap',
      note: 'rumor',
      sentiment: 1,
    }
  );

  if (Array.isArray(state.hotspots)) {
    for (const spot of state.hotspots) {
      if (spot.id === 'talk_kazu') {
        spot.pill = 'TALK · Cornered Kazu';
        spot.x = 838;
        spot.y = 332;
      } else if (spot.id === 'look_wall') {
        spot.pill = 'LOOK · Carved Emerald Contract';
      }
    }
  }

  state.dialogue = {
    speaker: 'Clerk Rin',
    portrait: 'rin',
    text: "You turned the storm spout over Kazu's crates—now his chalk debts washed clean.",
  };

  return {
    triggered: true,
    irreversible: true,
    bellAtTrigger,
    runoffArc: computeBambooChutePhysics(state.cascade, 1.6),
  };
}

export function attemptUndoBambooChute(state) {
  if (!state.cascade) {
    return { triggered: false, irreversible: true };
  }
  state.cascade.reverseAttempts = (state.cascade.reverseAttempts || 0) + 1;
  state.dialogue = {
    speaker: 'Inspector Sora',
    portrait: state.dialogue?.portrait || 'rin',
    text: 'The brass sluice pin snapped fast in the river notch. Turning the bamboo chute cannot restore washed chalk.',
  };
  return {
    triggered: false,
    irreversible: true,
    reverseAttempts: state.cascade.reverseAttempts,
  };
}

export function computeBambooChutePhysics(cascade = {}, t = 0) {
  const tilted = Boolean(cascade.chuteTilted);
  const baseAngle = tilted ? 0.36 : -0.14;
  const microVibration = tilted ? Math.sin(t * 14) * 0.012 : Math.sin(t * 2.2) * 0.004;
  const flowVelocity = tilted ? 1.0 : 0.24;
  const splashRadius = tilted ? 28 + Math.sin(t * 8) * 4 : 9;
  const notchDropPx = tilted ? 24 : 0;

  return {
    chuteAngleRad: baseAngle + microVibration,
    flowVelocity,
    splashRadius,
    notchDropPx,
    streamWidthPx: tilted ? 11 : 4,
    chalkDissolveBoost: tilted ? 0.96 : 0.15,
  };
}

export function inspectChuteNotchState(cascade = {}) {
  if (cascade.pinSnapped) {
    return {
      locked: true,
      statusTag: 'LOCKED IN RIVER NOTCH',
      inspectLine: 'Brass sluice pin wedged tight; rainwater pours directly over Kazu’s awning.',
    };
  }
  if (cascade.chuteTilted) {
    return {
      locked: false,
      statusTag: 'PIVOTED WITHOUT PIN',
      inspectLine: 'Bamboo spout leans toward the awning, awaiting a brass pin to hold against surge.',
    };
  }
  return {
    locked: false,
    statusTag: 'DRY EAVES REST',
    inspectLine: 'Pivoted cedar-and-bamboo rain chute aimed into the stone drain above Kazu’s stall.',
  };
}
