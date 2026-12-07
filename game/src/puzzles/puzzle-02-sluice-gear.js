export function getPuzzle02SluiceGear() {
  return PUZZLE_02_BEATS.map((b) => ({ ...b }));
}

export function evaluatePuzzle02Beat(beatId, clueToken) {
  const beat = PUZZLE_02_BEATS.find((b) => b.id === beatId);
  if (!beat) return { solved: false, reason: 'unknown_beat' };
  const matched = beat.requiredTokens.includes(clueToken);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
  };
}

const PUZZLE_02_BEATS = [
  {
    id: 'p02_b1_axle_oil',
    sceneId: 'bridge',
    answerLabel: 'Unseized cedar axle',
    sourceStory: 'from Goro’s roastery ledger',
    requiredTokens: ['amber_flask', 'oil_axle'],
    clueText: 'Pressed camellia oil frees the salt-stiffened waterwheel bearing.',
  },
  {
    id: 'p02_b2_gear_key',
    sceneId: 'bridge',
    answerLabel: 'Engaged sluice pawl',
    sourceStory: 'from Elder Matsu’s workshop stamp',
    requiredTokens: ['mill_gear_key', 'engage_pawl'],
    clueText: 'Iron spline key locks the undershot wheel to the mill-race.',
  },
  {
    id: 'p02_b3_abutment_wash',
    sceneId: 'bridge',
    answerLabel: 'Carved guild share',
    sourceStory: "from mill-hand's eaves proverb",
    requiredTokens: ['jade_token', 'inspect_emerald_stone'],
    clueText: 'River spray clears moss off the carved bridge share stone.',
  },
  {
    id: 'p02_b4_kazu_glare',
    sceneId: 'bridge',
    answerLabel: 'Witnessed spout diversion',
    sourceStory: 'from Kazu’s archway confrontation',
    requiredTokens: ['kazu_saw_spout', 'river_charter'],
    clueText: 'Kazu admits seeing Sora divert the courtyard spout.',
  },
  {
    id: 'p02_b5_charter_match',
    sceneId: 'bridge',
    answerLabel: 'Verified river charter',
    sourceStory: 'from pre-storm barge bylaws',
    requiredTokens: ['river_charter', 'jade_token'],
    clueText: 'Original parchment bylaws match the bridge stone watermark.',
  },
];
