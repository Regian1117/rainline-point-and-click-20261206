export function getVillager10JuroProfile() {
  return {
    ...VILLAGER_10_PROFILE,
    patrolScenes: VILLAGER_10_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_10_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_10_PROFILE.topics },
    witnessCues: { ...VILLAGER_10_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_10_PROFILE.bellStageLines },
    choices: VILLAGER_10_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_10_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveJuroWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const towerLit = deeds.some((d) => d.id === 'valley_deed_66' || d.id === 'valley_deed_67') ||
    deedId === 'valley_deed_67';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = towerLit ? 2 : 1;
  const diegeticCue = towerLit ? VILLAGER_10_PROFILE.witnessCues.allied : VILLAGER_10_PROFILE.witnessCues.dry;
  const spokenLine = towerLit ? VILLAGER_10_PROFILE.washedLine : VILLAGER_10_PROFILE.defaultLine;
  return {
    actorId: 'juro',
    channel: 'HEARD',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listJuroRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_10_PROFILE.topics)) {
    lines.push({ id: `juro_topic_${key}`, text: VILLAGER_10_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_10_PROFILE.bellStageLines)) {
    lines.push({ id: `juro_bell_${bellKey}`, text: VILLAGER_10_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_10_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_10_PROFILE = {
  id: 'juro',
  displayName: 'Bell-Watch Juro',
  role: 'Monsoon Watchtower Keeper',
  portraitKey: 'juro',
  homeSceneId: 'watchtower',
  patrolScenes: ['watchtower', 'cistern', 'granary', 'canal'],
  defaultLine: '"Five hemp knots mark the storm cord, Inspector—every bell brings river crest one step nearer Dawn Wharf."',
  washedLine: '"The ochre beacon burns clear through monsoon rain! Harbor clerks are holding the wharf board for your proof."',
  trackedDeedIds: [
    'valley_deed_63',
    'valley_deed_64',
    'valley_deed_65',
    'valley_deed_66',
    'valley_deed_67',
    'valley_deed_68',
  ],
  witnessCues: {
    dry: 'JURO HEARD: bell cord',
    washed: 'JURO HEARD: third rung',
    hostile: 'JURO HEARD: dry dust',
    allied: 'JURO HEARD: ochre flare',
  },
  topics: {
    default: '"Five hemp knots mark the storm cord, Inspector—every bell brings river crest one step nearer Dawn Wharf."',
    rainline: '"Up here above the clouds you see both rainline halves at once: cedar roofs glowing warm, river valleys silver."',
    eaves_proverb: '"Watchtower rhyme: light ochre oil before the fourth ring, lock the harbor weir before the fifth."',
    chalk_ledger: '"Dry dust sits thick along the granary third rafter—no flood ever touched Kazu’s stored sacks."',
    waterwheel: '"From the tower rail I heard the bridge waterwheel break free and spin steady right after you oiled it."',
    kazu_crates: '"Nobody carried twenty tea crates across the granary yard—my cistern and cellar seals never moved."',
    flood_bells: '"Five knotted intervals on hemp rope never miss a storm crest by more than ten breaths."',
    wharf_verdict: '"One ochre beacon signal tells Clerk Rin to keep Kazu’s chalk brush away from the harbor board."',
    cistern_gauge: '"Drop a Jade Token against the cistern’s third rung to confirm where courtyard runoff drained."',
  },
  choices: [
    {
      id: 'juro_choice_beacon',
      label: 'Trim the watchtower ochre beacon with warmed camellia oil',
      requiresDeedId: 'valley_deed_67',
      memoryTag: '[REMEMBERS: Lit ochre harbor signal lantern]',
      responseText: 'Juro shields the bright flame: "Harbor pier rang back once—they are waiting for your carved proof now."',
      replySpeaker: 'Bell-Watch Juro',
      replyPortrait: 'juro',
      grantsDeedId: 'valley_deed_68',
      unlocksItem: null,
    },
    {
      id: 'juro_choice_granary',
      label: 'Point out the dry dust band on the granary third rafter',
      requiresDeedId: 'valley_deed_65',
      memoryTag: '[REMEMBERS: Audited granary high-rafter dust]',
      responseText: 'Juro nods sharply: "Twelve inches above sack level and dry as summer—Kazu’s flood excuse holds no water."',
      replySpeaker: 'Bell-Watch Juro',
      replyPortrait: 'juro',
      grantsDeedId: 'valley_deed_66',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells—five clear knots on the storm rope; start at the cistern and granary."' ,
    4: '"Four bells—cistern notch sits two inches shy of the northern spillway."',
    3: '"Three bells—I heard the bridge paddles catch cleanly across the mist."',
    2: '"Two bells—ochre harbor flare is burning bright; carry proof down to Dawn Wharf."',
    1: '"Final bell—dawn sun breaks past the watchtower eaves as the weir settles."',
  },
  rereadEntries: [
    { id: 'juro_r1', sceneId: 'kiln', requiresWash: false, text: 'Cellar Jar Audit: Sealed ash jar behind bellows disproves cellar theft report.' },
    { id: 'juro_r2', sceneId: 'cistern', requiresWash: true, text: 'Cistern Gauge: Storm surge halted two inches below northern stone spillway.' },
    { id: 'juro_r3', sceneId: 'granary', requiresWash: false, text: 'Granary Rafter: Unbroken dust band proves floor never flooded during storm.' },
    { id: 'juro_r4', sceneId: 'watchtower', requiresWash: false, text: 'Bell Cord Log: Five knotted intervals aligned with harbor tide crest.' },
    { id: 'juro_r5', sceneId: 'watchtower', requiresWash: true, text: 'Ochre Flare: Harbor clerks acknowledged tower beacon ahead of dawn hearing.' },
    { id: 'juro_r6', sceneId: 'canal', requiresWash: true, text: 'Upstream Surge: Tower bells tracked six-inch canal rise at third bell.' },
    { id: 'juro_r7', sceneId: 'wharf', requiresWash: true, text: 'Harbor Bell: Juro rings dawn clearance once Sora locks the bronze weir.' },
    { id: 'juro_r8', sceneId: 'watchtower', requiresWash: false, text: 'Valley Panorama: Eighteen rooftops link like stepping stones along the river.' },
    { id: 'juro_r9', sceneId: 'cistern', requiresWash: false, text: 'Stone Rim Rule: Moss below third rung always marks diverted gutter runoff.' },
    { id: 'juro_r10', sceneId: 'watchtower', requiresWash: true, text: 'Sunrise Watch: Cloud line parts eastward as monsoon waters carry cleanly seaward.' },
  ],
};
