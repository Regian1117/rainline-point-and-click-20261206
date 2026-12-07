export function buildMemoryAwareDialogue(state, actorId, topicId = 'default', villagerScript = null) {
  const deeds = Array.isArray(state.deeds) ? state.deeds : [];
  const washed = Boolean(state.cascade?.chalkWashed) ||
    deeds.some((d) => d.id === 'washed_kazu_crates');

  const speakerName = villagerScript?.displayName || DEFAULT_ACTOR_TITLES[actorId] || 'Clerk Rin';
  const portrait = extractSpeakerPortraitKey(actorId, villagerScript);
  const openingLine =
    villagerScript?.topics?.[topicId] ||
    (washed && villagerScript?.washedLine) ||
    villagerScript?.defaultLine ||
    DEFAULT_OPENING_LINES[actorId] ||
    'The rainline leaves stone clearer than ink.';

  const rawChoices = Array.isArray(villagerScript?.choices) && villagerScript.choices.length > 0
    ? villagerScript.choices
    : buildDefaultLoftChoices(washed);

  const choices = rawChoices.map((choice, idx) =>
    formatMemoryTaggedChoice(choice, idx, deeds, washed)
  );

  return {
    actorId,
    speaker: speakerName,
    portrait,
    openingLine,
    choices,
  };
}

export function selectDialogueReplyOption(state, optionIndex, options = []) {
  const choice = options[optionIndex];
  if (!choice) return null;

  state.selectedChoiceIndex = optionIndex;
  state.dialogue = {
    speaker: choice.replySpeaker || 'Elder Matsu',
    portrait: choice.replyPortrait || 'matsu',
    text: choice.responseText || 'Elder Matsu weighs your testimony beside the hearth.',
  };

  if (choice.unlocksItem && Array.isArray(state.satchel)) {
    const emptySlot = state.satchel.findIndex((item) => !item);
    if (emptySlot >= 0) {
      state.satchel[emptySlot] = choice.unlocksItem;
    }
  }

  return {
    selectedIndex: optionIndex,
    memoryTag: choice.memoryTag || '',
    grantedDeedId: choice.grantsDeedId || '',
  };
}

export function formatMemoryTaggedChoice(choice, index, deeds = [], washed = false) {
  const num = index + 1;
  const matchedDeed = choice.requiresDeedId
    ? deeds.find((d) => d.id === choice.requiresDeedId)
    : null;
  const tagText = matchedDeed
    ? `[MATSU REMEMBERS: ${matchedDeed.summary}]`
    : choice.memoryTag ??
      (index === 1 && washed
        ? "[MATSU REMEMBERS: You washed Kazu's crates before Bell 3]"
        : '');

  return {
    id: choice.id || `choice_${num}`,
    label: `${num}. ${choice.label}`,
    memoryTag: tagText,
    responseText: choice.responseText || '',
    replySpeaker: choice.replySpeaker || 'Elder Matsu',
    replyPortrait: choice.replyPortrait || 'matsu',
    grantsDeedId: choice.grantsDeedId || '',
    unlocksItem: choice.unlocksItem || null,
  };
}

export function extractSpeakerPortraitKey(actorId, villagerScript = null) {
  if (villagerScript && villagerScript.portraitKey) {
    return villagerScript.portraitKey;
  }
  const key = String(actorId || 'rin').toLowerCase();
  if (key === 'kazu' || key === 'matsu' || key === 'rin') {
    return key;
  }
  return 'rin';
}

function buildDefaultLoftChoices(washed) {
  return [
    {
      id: 'reply_paper_ledger',
      label: 'Show the dry paper ledger before the storm hit',
      memoryTag: '[KAZU STAYS SHIELDED — Rin remembers you hid the wash]',
      responseText:
        'Matsu shakes his head: "Dry paper only preserves the clerk’s fear. Bring me stone washed honest."',
    },
    {
      id: 'reply_carved_stone',
      label: 'Cite the carved stone debt revealed beneath the rainline',
      memoryTag: washed
        ? "[MATSU REMEMBERS: You washed Kazu's crates — earns Guild Seal]"
        : '[MATSU REMEMBERS: You inspected the cedar rainline]',
      responseText:
        'Matsu sets down his tea bowl: "You let the storm prove what chalk concealed. Carry the Guild Seal to Dawn Wharf."',
      grantsDeedId: 'earned_guild_seal',
    },
  ];
}

const DEFAULT_ACTOR_TITLES = {
  rin: 'Clerk Rin',
  kazu: 'Broker Kazu',
  matsu: 'Elder Matsu',
  toma: 'Mill-Hand Toma',
};

const DEFAULT_OPENING_LINES = {
  rin: "You turned the storm spout over Kazu's crates—now his chalk debts washed clean.",
  kazu: '"Keep that brass hook clear of my awning, Inspector."',
  matsu: '"Speak plainly, Inspector—did the storm ruin Kazu’s wares, or reveal his ink?"',
};
