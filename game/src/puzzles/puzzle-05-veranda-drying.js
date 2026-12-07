export function getPuzzle05VerandaDrying() {
  return PUZZLE_05_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle05Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_05_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const alreadyWashed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    bonusContext: alreadyWashed ? 'Rainline wash confirmed on veranda slate.' : 'Check cedar drip shadow.',
  };
}

export function getPuzzle05ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_05_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_05_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_05_META.code,
    title: PUZZLE_05_META.title,
    totalBeats: PUZZLE_05_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_05_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_05_META = {
  code: 'puzzle_05',
  title: 'Veranda Tea-Rack Drip Line & Terrace Runoff',
  act: 1,
  primarySceneId: 'veranda',
  secondarySceneId: 'terrace',
  theorem: 'Dry tea-leaf salt rings mark where the real cedar eaves sheltered honest harvest baskets.',
};

const PUZZLE_05_BEATS = [
  {
    id: 'p05_b1_rack_tilt',
    sceneId: 'veranda',
    answerLabel: 'Tilted drying bamboo rack',
    sourceStory: "from Hana's veranda sorting rule",
    requiredTokens: ['veranda_rack_tilt', 'brass_pin'],
    clueText: 'A loose cedar wedge tilts the top tea tray straight into the outer monsoon drip line.',
    proverbQuote: '"Set the bamboo tray level by three fingers, or storm splash spoils the first flush."',
    witnessNpcId: 'hana',
    rewardDeedId: 'valley_deed_45',
    rereadUnlockLine: 'Veranda Ledger Note: Tray #3 tilted six inches seaward before the second bell.',
  },
  {
    id: 'p05_b2_salt_ring',
    sceneId: 'veranda',
    answerLabel: 'Dry-leaf salt crust boundary',
    sourceStory: "from Toma's eaves proverb",
    requiredTokens: ['salt_ring_contrast', 'dry_ledger'],
    clueText: 'Comparing dry-basket leaves against rain-spotted matting exposes which crates were moved mid-storm.',
    proverbQuote: '"Honest cedar leaves dry crisp to the seam; hurried crates carry river mist inside."',
    witnessNpcId: 'toma',
    rewardDeedId: 'valley_deed_27',
    rereadUnlockLine: 'Drying Mat Entry: Crisp silver needles sat beneath the inner beam all morning.',
  },
  {
    id: 'p05_b3_veranda_tally',
    sceneId: 'veranda',
    answerLabel: 'Stamped basket bale count',
    sourceStory: "from Clerk Rin's morning count",
    requiredTokens: ['vermilion_seal', 'bale_count_verified'],
    clueText: 'Twelve woven tea baskets carry Rin’s wax chop, contradicting Kazu’s chalk claim of twenty.',
    proverbQuote: '"Wax holds fast under dry rafters; chalk grows tall only when no clerk looks twice."',
    witnessNpcId: 'rin',
    rewardDeedId: 'valley_deed_9',
    rereadUnlockLine: 'Wax Impression Audit: Twelve guild-sealed baskets logged before monsoon squall.',
  },
  {
    id: 'p05_b4_terrace_channel',
    sceneId: 'terrace',
    answerLabel: 'Blocked upper terrace gutter',
    sourceStory: "from Hana's terrace patrol",
    requiredTokens: ['terrace_gutter_clear', 'brass_pin'],
    clueText: 'A pine wedge in the upper terrace sluice forced rainwater down toward the broker’s loading gate.',
    proverbQuote: '"Clear the high terrace stones first, and the lower courtyard remembers its true course."',
    witnessNpcId: 'hana',
    rewardDeedId: 'valley_deed_46',
    rereadUnlockLine: 'Terrace Stone Note: Pine shim pulled from upper spillway beside row four.',
  },
  {
    id: 'p05_b5_terrace_runoff',
    sceneId: 'terrace',
    answerLabel: 'Terrace carved boundary stake',
    sourceStory: "from Mill-Hand Toma's ridge song",
    requiredTokens: ['jade_token', 'terrace_boundary_stake'],
    clueText: 'Moss washed from the third terrace terrace-post reveals the engraved Jade Guild harvest share.',
    proverbQuote: '"Green stone sleeps under fern and moss until monsoon water names the rightful grower."',
    witnessNpcId: 'toma',
    rewardDeedId: 'valley_deed_28',
    rereadUnlockLine: 'Carved Terrace Post: Four-tenths of autumn flush pledged to terrace sorters.',
  },
];
