export function getPuzzle06KilnCellar() {
  return PUZZLE_06_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle06Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_06_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const floodBell = state && typeof state.floodBell === 'number' ? state.floodBell : 5;
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    floodBellContext: `Evaluated at monsoon bell ${floodBell}.`,
  };
}

export function getPuzzle06ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_06_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_06_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_06_META.code,
    title: PUZZLE_06_META.title,
    totalBeats: PUZZLE_06_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_06_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_06_META = {
  code: 'puzzle_06',
  title: 'Kiln Cellar Flue & Cistern Overflow Proof',
  act: 1,
  primarySceneId: 'kiln',
  secondarySceneId: 'cistern',
  theorem: 'Charcoal soot and cistern limewash wash away evenly, leaving fired clay tallies intact.',
};

const PUZZLE_06_BEATS = [
  {
    id: 'p06_b1_flue_damp',
    sceneId: 'kiln',
    answerLabel: 'Damp brick flue draft',
    sourceStory: "from Roaster Goro's kiln riddle",
    requiredTokens: ['kiln_flue_draft', 'amber_flask'],
    clueText: 'Cold condensation on the west brick flue proves water seeped from the diverted courtyard drain.',
    proverbQuote: '"A singing kiln smells of pine smoke; a drowned flue tastes of river clay and lime."',
    witnessNpcId: 'goro',
    rewardDeedId: 'valley_deed_51',
    rereadUnlockLine: 'Kiln Draft Log: West brick damper cooled three hours before third-bell firing.',
  },
  {
    id: 'p06_b2_limewash_tally',
    sceneId: 'kiln',
    answerLabel: 'Fired clay brick tally',
    sourceStory: "from Goro's charcoal cellar note",
    requiredTokens: ['limewash_washed', 'dry_ledger'],
    clueText: 'Damp runoff strips white limewash from the kiln arch, exposing stamped guild firing numbers.',
    proverbQuote: '"Whitewash hides yesterday’s debt until steam and storm peel the wall back to clay."',
    witnessNpcId: 'goro',
    rewardDeedId: 'valley_deed_52',
    rereadUnlockLine: 'Arch Brick Stamp: Eight hundred catties fired under Elder Matsu guild seal.',
  },
  {
    id: 'p06_b3_ash_jar_seal',
    sceneId: 'kiln',
    answerLabel: 'Unbroken cellar ash jar',
    sourceStory: "from Bell-Watch Juro's inspection",
    requiredTokens: ['vermilion_seal', 'ash_jar_intact'],
    clueText: 'The stoneware tea-oil jar behind the bellows stayed sealed, disproving Kazu’s theft claim.',
    proverbQuote: '"Who breaks a sealed cellar jar leaves soot on his sleeve; untouched wax keeps silence."',
    witnessNpcId: 'juro',
    rewardDeedId: 'valley_deed_63',
    rereadUnlockLine: 'Cellar Vault Note: Oil jar #2 retained original vermilion chop without smudge.',
  },
  {
    id: 'p06_b4_cistern_notch',
    sceneId: 'cistern',
    answerLabel: 'High-water cistern notch',
    sourceStory: "from Juro's monsoon gauge tally",
    requiredTokens: ['cistern_notch_read', 'jade_token'],
    clueText: 'Fitting the Jade Token into the cistern’s third gauge notch shows runoff bypassed the main well.',
    proverbQuote: '"Water never lies about which spout fed it; watch the mossy rim below the third rung."',
    witnessNpcId: 'juro',
    rewardDeedId: 'valley_deed_64',
    rereadUnlockLine: 'Cistern Gauge Mark: Storm surge stopped two inches shy of the northern spillway.',
  },
  {
    id: 'p06_b5_cistern_seal',
    sceneId: 'cistern',
    answerLabel: 'Sealed cellar overflow valve',
    sourceStory: "from Kenji's cistern bylaw",
    requiredTokens: ['weir_key', 'cistern_valve_locked'],
    clueText: 'Locking the bronze cellar overflow valve prevents backflow from flooding the lower tea vaults.',
    proverbQuote: '"Turn the bronze gate before the fourth bell, or cellar steps become a river stair."',
    witnessNpcId: 'kenji',
    rewardDeedId: 'valley_deed_39',
    rereadUnlockLine: 'Cistern Valve Record: Overflow collar locked tight ahead of peak surge.',
  },
];
