export function getPuzzle07BambooAqueduct() {
  return PUZZLE_07_BEATS.map((b) => ({
    ...b,
    requiredTokens: b.requiredTokens.slice(),
  }));
}

export function evaluatePuzzle07Beat(beatId, clueToken, state = null) {
  const beat = PUZZLE_07_BEATS.find((b) => b.id === beatId);
  if (!beat) {
    return { solved: false, reason: 'unknown_beat' };
  }
  const matched = beat.requiredTokens.includes(clueToken);
  const pinUsed = Boolean(state && state.cascade && state.cascade.pinInserted);
  return {
    solved: matched,
    beatId,
    answerLabel: beat.answerLabel,
    sourceStory: beat.sourceStory,
    clueText: beat.clueText,
    rewardDeedId: matched ? beat.rewardDeedId : null,
    pinStateNote: pinUsed ? 'Courtyard brass pin alignment matches ridge flume.' : 'Check flume pin holes.',
  };
}

export function getPuzzle07ProgressSummary(solvedIds = []) {
  const solvedSet = new Set(Array.isArray(solvedIds) ? solvedIds : []);
  const remaining = PUZZLE_07_BEATS.filter((b) => !solvedSet.has(b.id));
  const solvedCount = PUZZLE_07_BEATS.length - remaining.length;
  return {
    puzzleCode: PUZZLE_07_META.code,
    title: PUZZLE_07_META.title,
    totalBeats: PUZZLE_07_BEATS.length,
    solvedCount,
    remainingBeats: remaining.map((b) => b.id),
    nextHint: remaining[0] ? remaining[0].proverbQuote : PUZZLE_07_META.theorem,
    isComplete: remaining.length === 0,
  };
}

const PUZZLE_07_META = {
  code: 'puzzle_07',
  title: 'Bamboo Aqueduct Spacing & Granary Dry-Beam',
  act: 2,
  primarySceneId: 'aqueduct',
  secondarySceneId: 'granary',
  theorem: 'Split bamboo flumes carry storm speed; their brass pin holes expose deliberate tampering.',
};

const PUZZLE_07_BEATS = [
  {
    id: 'p07_b1_joint_peg',
    sceneId: 'aqueduct',
    answerLabel: 'Matched bamboo joint pin',
    sourceStory: "from Toma's aqueduct spacing rule",
    requiredTokens: ['brass_pin', 'flume_joint_aligned'],
    clueText: 'Sliding the Brass Pin into the mid-span collar proves Kazu swapped a shorter spruce peg.',
    proverbQuote: '"Every three nodes of bamboo demand river brass; green wood swells and cheats the fall."',
    witnessNpcId: 'toma',
    rewardDeedId: 'valley_deed_29',
    rereadUnlockLine: 'Flume Collar #4: Fresh spruce splinter wedged out of gauge beside brass bore.',
  },
  {
    id: 'p07_b2_silt_trap',
    sceneId: 'aqueduct',
    answerLabel: 'Clear aqueduct silt basket',
    sourceStory: "from Lockkeeper Kenji's canal log",
    requiredTokens: ['silt_trap_cleared', 'mill_gear_key'],
    clueText: 'Lifting the woven bamboo silt basket recovers a dropped bronze broker tag wedged in mud.',
    proverbQuote: '"What drops from a guilty sleeve in the courtyard washes down to the aqueduct screen."',
    witnessNpcId: 'kenji',
    rewardDeedId: 'valley_deed_40',
    rereadUnlockLine: 'Silt Screen Find: Stamped Kazu tally tag recovered above canal drop.',
  },
  {
    id: 'p07_b3_ridge_echo',
    sceneId: 'aqueduct',
    answerLabel: 'Third-node water cadence',
    sourceStory: "from Toma's eaves-to-ridge song",
    requiredTokens: ['cadence_counted', 'river_charter'],
    clueText: 'Timing the hollow bamboo drumbeat confirms full storm volume bypassed the granary trough.',
    proverbQuote: '"Tap twice on hollow cane: if the ring stays bright, Kazu starved the mill-race."',
    witnessNpcId: 'toma',
    rewardDeedId: 'valley_deed_30',
    rereadUnlockLine: 'Flume Cadence Note: South span rings hollow at two-fifths normal flood load.',
  },
  {
    id: 'p07_b4_granary_beam',
    sceneId: 'granary',
    answerLabel: 'Dry-beam chalk watermark',
    sourceStory: "from Bell-Watch Juro's granary round",
    requiredTokens: ['dry_ledger', 'granary_beam_mark'],
    clueText: 'Comparison against the high cedar lintel proves the stone granary never flooded as Kazu claimed.',
    proverbQuote: '"Dust on the third rafter mocks any broker crying ruin from wet floorboards."',
    witnessNpcId: 'juro',
    rewardDeedId: 'valley_deed_65',
    rereadUnlockLine: 'Granary Rafter Audit: Dust band untouched twelve inches above sack line.',
  },
  {
    id: 'p07_b5_granary_chute',
    sceneId: 'granary',
    answerLabel: 'Carved granary stone sill',
    sourceStory: "from Archivist Mei's stone census",
    requiredTokens: ['jade_token', 'granary_stone_sill'],
    clueText: 'Washing chalk off the granary threshold exposes the original rice-and-tea reserve covenant.',
    proverbQuote: '"Stone thresholds outlast ten brokers; wash the threshold and read the village share."',
    witnessNpcId: 'mei',
    rewardDeedId: 'valley_deed_57',
    rereadUnlockLine: 'Granary Threshold Stone: Twelve sacks monthly reserved for widow mill-hands.',
  },
];
