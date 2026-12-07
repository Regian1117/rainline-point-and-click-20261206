export function getPuzzle09LanternAlley() {
  return PUZZLE_09_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle09Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_09_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const deedsCount = state && Array.isArray(state.deeds) ? state.deeds.length : 0;
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    archiveEcho: `Alley lamps reflect ${deedsCount} recorded village deeds.`,
  };
}

export function getPuzzle09ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_09_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_09_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_09_META.code,
    title: PUZZLE_09_META.title,
    totalBeats: PUZZLE_09_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_09_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_09_META = {
  code: 'puzzle_09',
  title: 'Lantern Alley Shadows & Shrine Step Oath',
  act: 3,
  primarySceneId: 'alley',
  secondarySceneId: 'shrine',
  theorem: 'Warm tea-lanterns cast true shadows only where honest eaves shelter dry stone.',
};

const PUZZLE_09_BEATS = [
  {
    id: 'p09_b1_eaves_lantern',
    sceneId: 'alley',
    answerLabel: 'Swinging eaves lantern shadow',
    sourceStory: "from Hana's rain-lantern proverb",
    requiredTokens: ['lantern_shadow_align', 'brass_pin'],
    clueText: 'Pinning the crooked shop lantern back to its iron ring casts light onto a hidden chalk arrow.',
    proverbQuote: '"A lantern hung crooked makes shadows lie; set the ring straight to find the porter’s path."',
    witnessNpcId: 'hana',
    rewardDeedId: 'valley_deed_47',
    rereadUnlockLine: 'Alley Lantern Hook: Chalk arrow on wet slate points north toward the stone shrine.',
  },
  {
    id: 'p09_b2_puddle_mirror',
    sceneId: 'alley',
    answerLabel: 'Inverted beam sign reflection',
    sourceStory: "from Archivist Mei's alley sketch",
    requiredTokens: ['puddle_reflection_read', 'dry_ledger'],
    clueText: 'Reading the upside-down guild numeral in the rainwater mirror reveals the secret storage shed.',
    proverbQuote: '"What roof rafters hide from tall eyes, dark courtyard puddles show right-side clear."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_58',
    rereadUnlockLine: 'Alley Puddle Note: Reflected beam mark reads Shed Seven beside the shrine gate.',
  },
  {
    id: 'p09_b3_porter_strap',
    sceneId: 'alley',
    answerLabel: 'Snapped hemp crate strap',
    sourceStory: "from Ferrywoman Saki's street clue",
    requiredTokens: ['hemp_strap_match', 'vermilion_seal'],
    clueText: 'A torn green-dyed hemp cord snagged on the lantern post matches the missing crates from the ferry.',
    proverbQuote: '"Hurried porters leave frayed hemp at every corner lantern when the bell strikes two."',
    witnessNpcId: 'saki',
    rewardDeedId: 'valley_deed_35',
    rereadUnlockLine: 'Hemp Cord Evidence: Green-dyed braid matches ferry manifest chest ties.',
  },
  {
    id: 'p09_b4_shrine_moss',
    sceneId: 'shrine',
    answerLabel: 'Washed shrine step moss line',
    sourceStory: "from Archivist Mei's stone rubric",
    requiredTokens: ['shrine_moss_washed', 'jade_token'],
    clueText: 'Monsoon rain washing over the third shrine step illuminates carved emerald guild boundary letters.',
    proverbQuote: '"When rain reaches the third stone riser, the founder’s oath gleams jade against slate."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_59',
    rereadUnlockLine: 'Shrine Riser #3: Engraved guild covenant forbids private tolls during flood bells.',
  },
  {
    id: 'p09_b5_shrine_carving',
    sceneId: 'shrine',
    answerLabel: 'Founder guild oath tablet',
    sourceStory: "from Mei's ancestral shrine rubbing",
    requiredTokens: ['ledger_slab', 'shrine_oath_rubbing'],
    clueText: 'Taking a clean stone impression of the third-step oath ties the valley’s tea tax directly to mill shares.',
    proverbQuote: '"Press dry paper to wet stone; the past speaks clearly when no broker holds the brush."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_60',
    rereadUnlockLine: 'Shrine Stone Rubbing: Monsoon tolls revert automatically to valley workers at dawn.',
  },
];
