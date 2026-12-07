export function getPuzzle01EavesProverb() {
  return PUZZLE_01_BEATS.map((b) => ({ ...b }));
}

export function evaluatePuzzle01Beat(beatId, clueToken) {
  const beat = PUZZLE_01_BEATS.find((b) => b.id === beatId);
  if (!beat) return { solved: false, reason: 'unknown_beat' };
  const matched = beat.requiredTokens.includes(clueToken);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
  };
}

const PUZZLE_01_BEATS = [
  {
    id: 'p01_b1_eaves_line',
    sceneId: 'courtyard',
    answerLabel: 'Diagonal eaves boundary',
    sourceStory: "from mill-hand's eaves proverb",
    requiredTokens: ['eaves_chalk_contrast', 'brass_pin'],
    clueText: 'Dry chalk survives only inside the cedar drip shadow.',
  },
  {
    id: 'p01_b2_chute_pivot',
    sceneId: 'courtyard',
    answerLabel: 'Bamboo rain-chute diversion',
    sourceStory: "from mill-hand's eaves proverb",
    requiredTokens: ['brass_pin', 'divert_spout'],
    clueText: 'A brass pin wedges the bamboo chute toward Kazu’s stall.',
  },
  {
    id: 'p01_b3_chalk_wash',
    sceneId: 'courtyard',
    answerLabel: 'Washed false chalk tally',
    sourceStory: 'from monsoon runoff test',
    requiredTokens: ['chalk_washed', 'brass_pin'],
    clueText: 'Monsoon runoff dissolves Kazu’s chalk claim down to bare stone.',
  },
  {
    id: 'p01_b4_emerald_debt',
    sceneId: 'courtyard',
    answerLabel: 'Carved guild share',
    sourceStory: "from mill-hand's eaves proverb",
    requiredTokens: ['emerald_stone_read', 'jade_token'],
    clueText: 'Original twelve-silver guild share glows beneath washed plaster.',
  },
  {
    id: 'p01_b5_vault_retreat',
    sceneId: 'courtyard',
    answerLabel: 'Kazu retreats to vault',
    sourceStory: 'from Rin witness testimony',
    requiredTokens: ['kazu_retreated', 'vermilion_seal'],
    clueText: 'Clerk Rin logs Kazu entering the Tea Vault soaked from the spout.',
  },
];
