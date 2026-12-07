export function getPuzzle04AqueductGate() {
  return PUZZLE_04_BEATS.map((b) => ({ ...b }));
}

export function evaluatePuzzle04Beat(beatId, clueToken) {
  const beat = PUZZLE_04_BEATS.find((b) => b.id === beatId);
  if (!beat) return { solved: false, reason: 'unknown_beat' };
  const matched = beat.requiredTokens.includes(clueToken);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
  };
}

const PUZZLE_04_BEATS = [
  {
    id: 'p04_b1_bamboo_joint',
    sceneId: 'aqueduct',
    answerLabel: 'Cleared aqueduct joint',
    sourceStory: 'from Toma’s roof inspection',
    requiredTokens: ['brass_pin', 'clear_joint'],
    clueText: 'Removing silt from the aqueduct collar restores upper runoff.',
  },
  {
    id: 'p04_b2_ferry_tide',
    sceneId: 'ferry',
    answerLabel: 'Timed slack-tide crossing',
    sourceStory: 'from Kenji’s ferry bell chart',
    requiredTokens: ['river_charter', 'check_tide'],
    clueText: 'Bell markers align with the ferry pilings below the stone arch.',
  },
  {
    id: 'p04_b3_granary_seal',
    sceneId: 'granary',
    answerLabel: 'Matched granary wax chop',
    sourceStory: 'from Saki’s vault manifest',
    requiredTokens: ['vermilion_seal', 'granary_door'],
    clueText: 'Red wax stamp exposes mismatched tea crate weights.',
  },
  {
    id: 'p04_b4_cistern_echo',
    sceneId: 'cistern',
    answerLabel: 'Located hollow weir pipe',
    sourceStory: 'from Juro’s cistern proverb',
    requiredTokens: ['mill_gear_key', 'tap_pipe'],
    clueText: 'Tapping the bronze cistern pipe reveals where Kazu hid the bypass.',
  },
  {
    id: 'p04_b5_canal_notch',
    sceneId: 'canal',
    answerLabel: 'Aligned canal lock notch',
    sourceStory: 'from Mei’s dawn tally',
    requiredTokens: ['weir_key', 'align_lock'],
    clueText: 'Weir key seats cleanly into the lower canal lock collar.',
  },
];
