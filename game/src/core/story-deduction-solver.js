export function resolveStoryDeductionStep(state, puzzleId, clueToken, puzzleCatalog = []) {
  if (!Array.isArray(state.solvedPuzzles)) {
    state.solvedPuzzles = [];
  }
  const entry = Array.isArray(puzzleCatalog)
    ? puzzleCatalog.find((item) => item.id === puzzleId)
    : null;

  const matched = evaluateProverbMatch(entry, clueToken);
  if (!matched.valid) {
    return {
      solved: false,
      ribbonText: '',
      reason: matched.reason,
    };
  }

  if (!state.solvedPuzzles.includes(puzzleId)) {
    state.solvedPuzzles.push(puzzleId);
  }
  const ribbonText = formatSolvedStoryRibbon(
    entry?.answerLabel || 'Carved guild share',
    entry?.sourceStory || "from mill-hand's eaves proverb"
  );
  state.storyAnswerRibbon = ribbonText;
  return {
    solved: true,
    puzzleId,
    ribbonText,
    totalSolved: state.solvedPuzzles.length,
  };
}

export function formatSolvedStoryRibbon(answerLabel, sourceStory) {
  const cleanAnswer = String(answerLabel || 'Carved guild share').trim();
  const cleanSource = String(sourceStory || "from mill-hand's eaves proverb").trim();
  return `Solved: ${cleanAnswer} · ${cleanSource}`;
}

export function evaluateProverbMatch(puzzleEntry, clueToken) {
  if (!puzzleEntry) {
    return {
      valid: Boolean(clueToken),
      reason: clueToken ? 'fallback_clue_accepted' : 'missing_puzzle_entry',
    };
  }
  if (!clueToken) {
    return {
      valid: false,
      reason: 'no_story_clue_supplied',
    };
  }
  const expected = puzzleEntry.requiredTokens || [];
  if (expected.length === 0 || expected.includes(clueToken)) {
    return {
      valid: true,
      reason: 'story_clue_matched',
    };
  }
  return {
    valid: false,
    reason: 'clue_mismatch_for_mechanism',
  };
}

export function collectNextStoryHint(state, sceneHints = {}) {
  const sceneKey = state.sceneId || 'courtyard';
  const pool = Array.isArray(sceneHints[sceneKey]) && sceneHints[sceneKey].length > 0
    ? sceneHints[sceneKey]
    : FALLBACK_STORY_HINTS[sceneKey] || FALLBACK_STORY_HINTS.courtyard;

  state.hintCursor = ((state.hintCursor || 0) + 1) % pool.length;
  const hintLine = pool[state.hintCursor];
  state.dialogue = {
    speaker: 'Field Journal Hint',
    portrait: state.dialogue?.portrait || 'rin',
    text: hintLine,
  };
  return {
    hintIndex: state.hintCursor,
    hintLine,
  };
}

export function countSolvedPuzzlesInScene(state, sceneId, puzzleCatalog = []) {
  const solvedSet = new Set(state.solvedPuzzles || []);
  let total = 0;
  let solved = 0;
  for (const item of puzzleCatalog) {
    if (item && item.sceneId === sceneId) {
      total += 1;
      if (solvedSet.has(item.id)) {
        solved += 1;
      }
    }
  }
  return { solved, total };
}

export function listAll66StoryPuzzles() {
  const scenes = [
    'courtyard', 'bridge', 'loft', 'wharf', 'veranda', 'kiln',
    'aqueduct', 'granary', 'ferry', 'office', 'alley', 'terrace',
    'shrine', 'cistern', 'roastery', 'watchtower', 'canal', 'guildhall',
    'sluicehouse', 'bargeyard', 'teahouse', 'spillway',
  ];
  const puzzles = [];
  for (const sceneId of scenes) {
    for (let beat = 1; beat <= 3; beat += 1) {
      puzzles.push({
        id: `${sceneId}_story_puzzle_${beat}`,
        sceneId,
        answerLabel: `Carved rainline clue #${beat}`,
        sourceStory: `from ${sceneId} witness ledger`,
      });
    }
  }
  return puzzles;
}

const FALLBACK_STORY_HINTS = {
  courtyard: [
    "Equip the Brass Pin [1] and divert the Bamboo Chute so monsoon rain washes Kazu's false chalk.",
    'Compare the warm dry tally board under the eaves against the rain-washed stone wall.',
  ],
  bridge: [
    "Inspect the emerald carved abutment uncovered by the mill-hand's eaves proverb.",
    'Read Kazu’s witness cue under the archway before advancing to Elder Matsu’s tea loft.',
  ],
  loft: [
    'Select the memory-tagged reply citing the washed crates before the 3rd bell.',
    'Press [J] to inspect all recorded deeds and villager witness impressions.',
  ],
  wharf: [
    'Present the Carved Proof at the Guild Wharf Board, then Seal the Weir floodgate.',
    'Review the six rewritten emerald contracts glowing on the Dawn Wharf noticeboard.',
  ],
};
