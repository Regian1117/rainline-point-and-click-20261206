export function getPuzzle08BrokerOffice() {
  return PUZZLE_08_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle08Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_08_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const kazuSentiment = state && state.witnessLog && state.witnessLog.kazu
    ? state.witnessLog.kazu.sentiment
    : 0;
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    brokerTension: kazuSentiment < 0 ? 'Kazu guards the office desk closely.' : 'Desk open for audit.',
  };
}

export function getPuzzle08ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_08_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_08_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_08_META.code,
    title: PUZZLE_08_META.title,
    totalBeats: PUZZLE_08_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_08_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_08_META = {
  code: 'puzzle_08',
  title: "Broker Office Double Books & Ferry Tonnage Audit",
  act: 2,
  primarySceneId: 'office',
  secondarySceneId: 'ferry',
  theorem: 'Double-column ink smudges whenever dry paper numbers contradict river ferry tonnage.',
};

const PUZZLE_08_BEATS = [
  {
    id: 'p08_b1_wax_counterfeit',
    sceneId: 'office',
    answerLabel: 'Counterfeit cold wax seal',
    sourceStory: "from Clerk Rin's seal comparison",
    requiredTokens: ['vermilion_seal', 'wax_offset_check'],
    clueText: 'Pressing the authentic Tea Seal beside Kazu’s receipt reveals a missing notch on his forge.',
    proverbQuote: '"Cinnabar cooled too fast cracks along the guild crane wing."',
    witnessNpcId: 'rin',
    rewardDeedId: 'valley_deed_10',
    rereadUnlockLine: 'Seal Comparison Sheet: Forged crane crest lacks the left river-wave notch.',
  },
  {
    id: 'p08_b2_double_ledger',
    sceneId: 'office',
    answerLabel: 'Overwritten abacus ledger',
    sourceStory: "from Clerk Rin's ink-wash audit",
    requiredTokens: ['dry_ledger', 'abacus_mismatch'],
    clueText: 'Matching Sora’s dry pocket ledger to Kazu’s desk scroll uncovers four erased freight entries.',
    proverbQuote: '"A wet thumb blurs fresh ink; carved abacus beads remember every silver coin."',
    witnessNpcId: 'rin',
    rewardDeedId: 'valley_deed_11',
    rereadUnlockLine: 'Office Scroll Margin: Four crossed freight totals match the courtyard stone debt.',
  },
  {
    id: 'p08_b3_desk_drawer',
    sceneId: 'office',
    answerLabel: 'Hidden wharf bond drawer',
    sourceStory: "from Broker Kazu's slipped note",
    requiredTokens: ['mill_gear_key', 'desk_latch_open'],
    clueText: 'A slim iron spline slips the ledger cabinet catch, revealing pawned mill-hand promissory slips.',
    proverbQuote: '"Locks built from mill scrap open to the same millwright key."',
    witnessNpcId: 'kazu',
    rewardDeedId: 'valley_deed_15',
    rereadUnlockLine: 'Drawer Bundle: Six mill-hand labor notes held against unpaid monsoon tolls.',
  },
  {
    id: 'p08_b4_ferry_draught',
    sceneId: 'ferry',
    answerLabel: 'Shallow ferry hull waterline',
    sourceStory: "from Ferrywoman Saki's river eye",
    requiredTokens: ['river_charter', 'ferry_draught_read'],
    clueText: 'Saki’s hull draught marks prove Kazu unloaded heavy tea chests before the storm bell.',
    proverbQuote: '"A barge riding two hands high carries air and excuses, never honest cargo."',
    witnessNpcId: 'saki',
    rewardDeedId: 'valley_deed_33',
    rereadUnlockLine: 'Ferry Pier Post: Morning punt rode three inches lighter than Kazu’s manifest.',
  },
  {
    id: 'p08_b5_ferry_manifest',
    sceneId: 'ferry',
    answerLabel: 'Signed ferryman cargo roll',
    sourceStory: "from Ferrywoman Saki's testimony",
    requiredTokens: ['signed_affidavit', 'saki_cargo_roll'],
    clueText: 'Saki hands over her chalk-free wooden tally stick showing exactly eight chests crossed at dawn.',
    proverbQuote: '"Notched alder wood cannot smudge in mist; count eight cuts from bow to stern."',
    witnessNpcId: 'saki',
    rewardDeedId: 'valley_deed_34',
    rereadUnlockLine: 'Alder Tally Stick: Eight notches signed by Saki at first ferry crossing.',
  },
];
