export function getPuzzle03HearthMemory() {
  return PUZZLE_03_BEATS.map((b) => ({ ...b }));
}

export function evaluatePuzzle03Beat(beatId, clueToken) {
  const beat = PUZZLE_03_BEATS.find((b) => b.id === beatId);
  if (!beat) return { solved: false, reason: 'unknown_beat' };
  const matched = beat.requiredTokens.includes(clueToken);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
  };
}

const PUZZLE_03_BEATS = [
  {
    id: 'p03_b1_dry_comparison',
    sceneId: 'loft',
    answerLabel: 'Rejected paper forgery',
    sourceStory: 'from dry-vs-wet ink check',
    requiredTokens: ['dry_ledger', 'show_paper'],
    clueText: 'Elder Matsu spots fresh chalk dust inside Kazu’s paper ledger.',
  },
  {
    id: 'p03_b2_third_bell_deed',
    sceneId: 'loft',
    answerLabel: 'Verified third-bell deed',
    sourceStory: "from Rin's bell tally",
    requiredTokens: ['washed_kazu_crates', 'reply_carved_stone'],
    clueText: 'Matsu remembers Sora washing Kazu’s crates before the third bell.',
  },
  {
    id: 'p03_b3_tea_tray_weight',
    sceneId: 'loft',
    answerLabel: 'Balanced tea-basket tare',
    sourceStory: 'from Hana’s terrace scale',
    requiredTokens: ['jade_token', 'tare_scale'],
    clueText: 'Jade counterweight matches the twelve-silver guild basket standard.',
  },
  {
    id: 'p03_b4_kettle_steam',
    sceneId: 'loft',
    answerLabel: 'Steamed hidden chop',
    sourceStory: 'from sorting-loft brazier steam',
    requiredTokens: ['amber_flask', 'steam_seal'],
    clueText: 'Hearth steam lifts wax residue over the old guild chop.',
  },
  {
    id: 'p03_b5_guild_seal_grant',
    sceneId: 'loft',
    answerLabel: 'Entrusted Guild Master Seal',
    sourceStory: 'from Elder Matsu’s decree',
    requiredTokens: ['guild_seal', 'reply_carved_stone'],
    clueText: 'Matsu grants Sora the brass-and-crimson Guild Master Seal.',
  },
];
