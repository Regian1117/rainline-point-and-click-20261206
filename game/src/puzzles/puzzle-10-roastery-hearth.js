export function getPuzzle10RoasteryHearth() {
  return PUZZLE_10_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle10Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_10_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const sealReady = Boolean(state && Array.isArray(state.deeds) && state.deeds.length >= 3);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    elderTrustReady: sealReady,
  };
}

export function getPuzzle10ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_10_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_10_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_10_META.code,
    title: PUZZLE_10_META.title,
    totalBeats: PUZZLE_10_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_10_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_10_META = {
  code: 'puzzle_10',
  title: 'Roastery Hearth Steam Test & Elder Guild Seal',
  act: 3,
  primarySceneId: 'roastery',
  secondarySceneId: 'loft',
  theorem: 'Warm hearth steam draws out rice-water ink just as monsoon rain strips chalk.',
};

const PUZZLE_10_BEATS = [
  {
    id: 'p10_b1_brazier_steam',
    sceneId: 'roastery',
    answerLabel: 'Warmed camellia oil press',
    sourceStory: "from Roaster Goro's brazier craft",
    requiredTokens: ['amber_flask', 'oil_warmed_hearth'],
    clueText: 'Warming the amber camellia flask beside glowing charcoal thins the oil enough for rusted sluice gears.',
    proverbQuote: '"Cold press oil clings like winter sap; three breaths over charcoal set iron singing."',
    witnessNpcId: 'goro',
    rewardDeedId: 'valley_deed_53',
    rereadUnlockLine: 'Roastery Brazier Log: Camellia oil warmed to clear amber sheen beside pan two.',
  },
  {
    id: 'p10_b2_hidden_rice_ink',
    sceneId: 'roastery',
    answerLabel: 'Steam-revealed rice-ink tally',
    sourceStory: "from Goro's roasting pan secret",
    requiredTokens: ['river_charter', 'hearth_steam_test'],
    clueText: 'Holding the river charter above kettle steam reveals Elder Matsu’s hidden rice-ink endorsement.',
    proverbQuote: '"Tea steam wakes sleeping rice ink on parchment before the inkpot dries."',
    witnessNpcId: 'goro',
    rewardDeedId: 'valley_deed_54',
    rereadUnlockLine: 'Steamed Charter Margin: Matsu’s rice-ink seal names Clerk Rin interim wharf trustee.',
  },
  {
    id: 'p10_b3_bamboo_sieve',
    sceneId: 'roastery',
    answerLabel: 'Unscorched first-flush leaves',
    sourceStory: "from Hana's roastery grade check",
    requiredTokens: ['dry_ledger', 'roastery_grade_check'],
    clueText: 'First-flush leaves stored in the roastery bins show zero storm mold despite Kazu’s claim.',
    proverbQuote: '"Open a roast bin in monsoon weather: honest cedar smoke greets you, never sour mold."',
    witnessNpcId: 'hana',
    rewardDeedId: 'valley_deed_48',
    rereadUnlockLine: 'Roast Bin Grade: Whole silver-tip harvest remains crisp and market-ready.',
  },
  {
    id: 'p10_b4_loft_witness',
    sceneId: 'loft',
    answerLabel: 'Witnessed third-bell testimony',
    sourceStory: "from Elder Matsu's loft audience",
    requiredTokens: ['washed_kazu_crates', 'carved_debt_cited'],
    clueText: 'Citing the washed courtyard crates before the third bell convinces Matsu your proof stands on stone.',
    proverbQuote: '"Bring stone washed by heaven’s rain, never hurried tallies scribbled under eaves."',
    witnessNpcId: 'matsu',
    rewardDeedId: 'valley_deed_21',
    rereadUnlockLine: 'Loft Hearing Record: Matsu verified courtyard stone proof before third storm bell.',
  },
  {
    id: 'p10_b5_matsu_seal',
    sceneId: 'loft',
    answerLabel: 'Guild Master Seal entrusted',
    sourceStory: "from Elder Matsu's hearth decree",
    requiredTokens: ['guild_seal', 'earned_guild_seal'],
    clueText: 'Elder Matsu entrusts his brass-and-crimson Guild Master Seal for the dawn hearing at the wharf.',
    proverbQuote: '"Carry my guild chop to Dawn Wharf, Inspector—let carved stone answer chalk."',
    witnessNpcId: 'matsu',
    rewardDeedId: 'earned_guild_seal',
    rereadUnlockLine: 'Guild Decree: Inspector Sora authorized to seal the weir and lock wharf contracts.',
  },
];
