export function getPuzzle11CanalWatch() {
  return PUZZLE_11_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle11Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_11_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const bell = state && typeof state.floodBell === 'number' ? state.floodBell : 5;
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    bellsRemaining: bell,
  };
}

export function getPuzzle11ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_11_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_11_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_11_META.code,
    title: PUZZLE_11_META.title,
    totalBeats: PUZZLE_11_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_11_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_11_META = {
  code: 'puzzle_11',
  title: 'Watchtower Monsoon Bells & Canal Lock Weir Key',
  act: 4,
  primarySceneId: 'canal',
  secondarySceneId: 'watchtower',
  theorem: 'Five brass watchtower bells measure river rise; only the tempered weir key locks the canal gate.',
};

const PUZZLE_11_BEATS = [
  {
    id: 'p11_b1_bell_rope',
    sceneId: 'watchtower',
    answerLabel: 'Five-bell flood interval gauge',
    sourceStory: "from Bell-Watch Juro's tower log",
    requiredTokens: ['bell_gauge_checked', 'dry_ledger'],
    clueText: 'Juro’s knotted bell cord proves the storm crest hits Dawn Wharf exactly at the fifth ring.',
    proverbQuote: '"Five knots on hemp rope, five rings across the mist—lock the weir before silence falls."',
    witnessNpcId: 'juro',
    rewardDeedId: 'valley_deed_66',
    rereadUnlockLine: 'Watchtower Rope Log: Crest timing verified at fifth monsoon bell.',
  },
  {
    id: 'p11_b2_signal_flag',
    sceneId: 'watchtower',
    answerLabel: 'Ochre harbor signal lantern',
    sourceStory: "from Watchtower Juro's storm signal",
    requiredTokens: ['amber_flask', 'tower_lantern_lit'],
    clueText: 'Trimming the storm beacon with pressed camellia oil signals Dawn Wharf that proof is en route.',
    proverbQuote: '"Amber flame in monsoon dark tells the harbor clerks to hold the chalk brush back."',
    witnessNpcId: 'juro',
    rewardDeedId: 'valley_deed_67',
    rereadUnlockLine: 'Tower Beacon Note: Harbor clerks acknowledged ochre flare ahead of dawn tide.',
  },
  {
    id: 'p11_b3_canal_marker',
    sceneId: 'canal',
    answerLabel: 'Carved canal high-water stone',
    sourceStory: "from Lockkeeper Kenji's pier rule",
    requiredTokens: ['jade_token', 'canal_marker_read'],
    clueText: 'Matching the Jade Token to the submerged canal pillar confirms six inches of deliberate upstream diversion.',
    proverbQuote: '"Submerged jade measures every stolen bucket diverted onto a neighbor’s yard."',
    witnessNpcId: 'kenji',
    rewardDeedId: 'valley_deed_41',
    rereadUnlockLine: 'Canal Pillar Mark: Upstream sluice diversion added six inches at third bell.',
  },
  {
    id: 'p11_b4_lock_chain',
    sceneId: 'canal',
    answerLabel: 'Unjammed canal lock pawl',
    sourceStory: "from Lockkeeper Kenji's iron lore",
    requiredTokens: ['mill_gear_key', 'lock_pawl_freed'],
    clueText: 'Working the Mill Gear Key along the rusted gate pawl clears drift timber blocking the main lock.',
    proverbQuote: '"River timber jams iron teeth; a patient spline key clears the tooth without snapping."',
    witnessNpcId: 'kenji',
    rewardDeedId: 'valley_deed_42',
    rereadUnlockLine: 'Canal Lock Pawl: Drift cedar cleared from southern iron gate tooth.',
  },
  {
    id: 'p11_b5_lock_pin',
    sceneId: 'canal',
    answerLabel: 'Tempered bronze weir key',
    sourceStory: "from Kenji's lockhouse covenant",
    requiredTokens: ['weir_key', 'weir_key_claimed'],
    clueText: 'Kenji unlocks the lockhouse chest and passes Sora the salt-tempered bronze Weir Key.',
    proverbQuote: '"Only the tempered bronze key seats the harbor weir against a five-bell tide."',
    witnessNpcId: 'kenji',
    rewardDeedId: 'valley_deed_43',
    rereadUnlockLine: 'Lockhouse Vault: Cast bronze Weir Key issued to Inspector Sora for wharf sealing.',
  },
];
