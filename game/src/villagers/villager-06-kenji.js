export function getVillager06KenjiProfile() {
  return {
    ...VILLAGER_06_PROFILE,
    patrolScenes: VILLAGER_06_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_06_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_06_PROFILE.topics },
    witnessCues: { ...VILLAGER_06_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_06_PROFILE.bellStageLines },
    choices: VILLAGER_06_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_06_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveKenjiWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const lockCleared = deeds.some((d) => d.id === 'valley_deed_42' || d.id === 'valley_deed_43') ||
    deedId === 'valley_deed_43';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = lockCleared ? 2 : 1;
  const diegeticCue = lockCleared ? VILLAGER_06_PROFILE.witnessCues.allied : VILLAGER_06_PROFILE.witnessCues.dry;
  const spokenLine = lockCleared ? VILLAGER_06_PROFILE.washedLine : VILLAGER_06_PROFILE.defaultLine;
  return {
    actorId: 'kenji',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listKenjiRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_06_PROFILE.topics)) {
    lines.push({ id: `kenji_topic_${key}`, text: VILLAGER_06_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_06_PROFILE.bellStageLines)) {
    lines.push({ id: `kenji_bell_${bellKey}`, text: VILLAGER_06_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_06_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_06_PROFILE = {
  id: 'kenji',
  displayName: 'Lockkeeper Kenji',
  role: 'Canal Weir Lockkeeper',
  portraitKey: 'kenji',
  homeSceneId: 'canal',
  patrolScenes: ['canal', 'watchtower', 'aqueduct', 'cistern'],
  defaultLine: '"Iron gates rust slow, Inspector, yet driftwood jammed by careless sluice pins breaks a tooth fast."',
  washedLine: '"You cleared the lock pawl cleanly—take the tempered bronze Weir Key straight to Dawn Wharf."',
  trackedDeedIds: [
    'valley_deed_39',
    'valley_deed_40',
    'valley_deed_41',
    'valley_deed_42',
    'valley_deed_43',
    'valley_deed_44',
  ],
  witnessCues: {
    dry: 'KENJI SAW: lock gauge',
    washed: 'KENJI SAW: silt screen',
    hostile: 'KENJI SAW: drift jam',
    allied: 'KENJI SAW: weir key',
  },
  topics: {
    default: '"Iron gates rust slow, Inspector, yet driftwood jammed by careless sluice pins breaks a tooth fast."',
    rainline: '"Watch the green tide mark along the canal stone—rain tells which channel someone diverted."',
    eaves_proverb: '"Lockkeepers say: seal the bronze collar before the fourth bell, or water picks its own path."',
    chalk_ledger: '"No chalk lasts ten heartbeats on a wet lock wall; every depth here is chiselled granite."',
    waterwheel: '"When the bridge gear binds, upstream back-pressure slams straight into my canal silt screen."',
    kazu_crates: '"Recovered a stamped Kazu tally tag caught right in the aqueduct bamboo silt basket."',
    flood_bells: '"Five bells mark the monsoon crest. Every minute counts once river water tops the third notch."',
    wharf_verdict: '"Turn the bronze Weir Key at the harbor wheel only after Clerk Rin verifies the six contracts."',
    weir_key: '"Salt-tempered bronze lives in the lockhouse chest—you need Elder Matsu’s spline key to free the pawl first."',
  },
  choices: [
    {
      id: 'kenji_choice_pawl',
      label: 'Free the jammed canal lock pawl with the Mill Gear Key',
      requiresDeedId: 'valley_deed_42',
      memoryTag: '[REMEMBERS: Cleared drift timber from lock tooth]',
      responseText: 'Kenji opens the iron lockbox: "Clean work. Take the bronze Weir Key—Dawn Wharf needs it before crest."',
      replySpeaker: 'Lockkeeper Kenji',
      replyPortrait: 'kenji',
      grantsDeedId: 'valley_deed_43',
      unlocksItem: null,
    },
    {
      id: 'kenji_choice_silt',
      label: 'Inspect the stamped broker tag washed into the silt basket',
      requiresDeedId: 'valley_deed_40',
      memoryTag: '[REMEMBERS: Recovered Kazu tag from silt screen]',
      responseText: 'Kenji scowls: "Proof he stood at the upper flume himself—nobody drops brass tags by accident."',
      replySpeaker: 'Lockkeeper Kenji',
      replyPortrait: 'kenji',
      grantsDeedId: 'valley_deed_44',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells left—cistern overflow valve is still dry enough to turn smoothly."',
    4: '"Four bells—aqueduct silt basket just caught a brass tag washed down from courtyard level."',
    3: '"Three bells—canal high-water mark jumped six inches from upstream diversion."',
    2: '"Two bells—weir chains hum under flood pressure; hurry down to Dawn Wharf with the bronze key."',
    1: '"Final bell—every lock gate holds steady while the harbor weir closes."',
  },
  rereadEntries: [
    { id: 'kenji_r1', sceneId: 'cistern', requiresWash: false, text: 'Cistern Valve Log: Cellar overflow collar locked tight before fourth bell.' },
    { id: 'kenji_r2', sceneId: 'aqueduct', requiresWash: true, text: 'Silt Screen Find: Dropped Kazu broker tag recovered above canal drop.' },
    { id: 'kenji_r3', sceneId: 'canal', requiresWash: true, text: 'Canal Pillar Stone: Jade token fits six-inch upstream diversion notch.' },
    { id: 'kenji_r4', sceneId: 'canal', requiresWash: false, text: 'Gate Pawl Report: Cedar driftwood cleared cleanly with Matsu’s spline key.' },
    { id: 'kenji_r5', sceneId: 'canal', requiresWash: true, text: 'Lockhouse Issue: Bronze Weir Key entrusted to Inspector Sora for wharf closing.' },
    { id: 'kenji_r6', sceneId: 'watchtower', requiresWash: false, text: 'Bell Sync Note: Canal gauges track watchtower rings within half a cubit.' },
    { id: 'kenji_r7', sceneId: 'wharf', requiresWash: true, text: 'Harbor Floodgate: Bronze weir key seats cleanly into dawn pier wheel.' },
    { id: 'kenji_r8', sceneId: 'canal', requiresWash: false, text: 'Granite Depth Rule: Chiselled notches outlast lime marks by fifty winters.' },
    { id: 'kenji_r9', sceneId: 'aqueduct', requiresWash: false, text: 'Timber Collar: Proper brass pins prevent canal surges from backing up.' },
    { id: 'kenji_r10', sceneId: 'wharf', requiresWash: true, text: 'Post-Storm Flow: Excess monsoon surge drained safely seaward without pier damage.' },
  ],
};
