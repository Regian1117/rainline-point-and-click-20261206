export function getPuzzle12WharfReckoning() {
  return PUZZLE_12_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle12Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_12_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const ready = Boolean(
    state &&
      state.wharfState &&
      state.wharfState.proofPresented &&
      state.wharfState.weirSealed
  );
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    verdictSealed: ready,
  };
}

export function getPuzzle12ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_12_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_12_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_12_META.code,
    title: PUZZLE_12_META.title,
    totalBeats: PUZZLE_12_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_12_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_12_META = {
  code: 'puzzle_12',
  title: 'Guild Hall Covenant & Dawn Wharf Final Reckoning',
  act: 4,
  primarySceneId: 'wharf',
  secondarySceneId: 'guildhall',
  theorem: 'What the rain washes off chalk boards leaves six emerald stone contracts standing at dawn.',
};

const PUZZLE_12_BEATS = [
  {
    id: 'p12_b1_guild_roll',
    sceneId: 'guildhall',
    answerLabel: 'Six restored guild contracts',
    sourceStory: "from Archivist Mei's stone archive",
    requiredTokens: ['ledger_slab', 'guild_roll_matched'],
    clueText: 'Laying the Carved Debt Slab beside the Guild Hall plinth matches all six rewritten emerald clauses.',
    proverbQuote: '"Six lines cut deep in valley slate bind every broker from mountain kiln to harbor pier."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_61',
    rereadUnlockLine: 'Guild Hall Plinth: Six clauses aligned identically with courtyard carved stone.',
  },
  {
    id: 'p12_b2_affidavit_chops',
    sceneId: 'guildhall',
    answerLabel: 'Three-clerk witnessed affidavit',
    sourceStory: "from Rin, Matsu, and Mei's ink chops",
    requiredTokens: ['signed_affidavit', 'three_chops_verified'],
    clueText: 'Combining Rin’s clerk chop, Matsu’s guild chop, and Mei’s archive mark seals the affidavit.',
    proverbQuote: '"One witness may stumble in mist; three guild chops stand firm against any storm."',
    witnessNpcId: 'rin',
    rewardDeedId: 'valley_deed_12',
    rereadUnlockLine: 'Affidavit Record: Three crimson ink chops bound beneath Dawn Wharf docket.',
  },
  {
    id: 'p12_b3_wharf_board',
    sceneId: 'wharf',
    answerLabel: 'Rewritten Guild Wharf Board',
    sourceStory: 'from six washed emerald contracts',
    requiredTokens: ['wharf_board_reread', 'guild_seal'],
    clueText: 'Stamping the Guild Master Seal beneath the wet Wharf Board clears Kazu’s six chalk revisions.',
    proverbQuote: '"Re-read the harbor board at dawn: emerald stone keeps what chalk tried to erase."',
    witnessNpcId: 'rin',
    rewardDeedId: 'presented_wharf_proof',
    rereadUnlockLine: 'Wharf Board Notice: Six changed contracts restored to mill-hands and clerks.',
  },
  {
    id: 'p12_b4_present_proof',
    sceneId: 'wharf',
    answerLabel: 'Carved proof presented at dawn',
    sourceStory: "from Clerk Rin's final docket",
    requiredTokens: ['present_proof', 'ledger_slab'],
    clueText: 'Presenting the Carved Debt Slab and Signed Affidavit before the harbor crowd settles the dispute.',
    proverbQuote: '"Hold stone to sunrise, and every false tally melts into harbor mist."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_62',
    rereadUnlockLine: 'Harbor Docket: Carved proof entered into permanent Dawn Wharf guild registry.',
  },
  {
    id: 'p12_b5_dawn_verdict',
    sceneId: 'wharf',
    answerLabel: 'Sealed harbor weir floodgate',
    sourceStory: "from Elder Matsu's dawn verdict",
    requiredTokens: ['seal_weir', 'weir_key'],
    clueText: 'Turning the bronze Weir Key locks the harbor floodgate cleanly as sunlight warms the wet piers.',
    proverbQuote: '"What the rain washes, the river carries; what stone remembers, the valley keeps."',
    witnessNpcId: 'matsu',
    rewardDeedId: 'valley_deed_22',
    rereadUnlockLine: 'Dawn Verdict: Harbor weir locked on restitution terms; harvest crates safe.',
  },
];
