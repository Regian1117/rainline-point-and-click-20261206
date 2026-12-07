export function getVillager01RinProfile() {
  return {
    ...VILLAGER_01_PROFILE,
    patrolScenes: VILLAGER_01_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_01_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_01_PROFILE.topics },
    witnessCues: { ...VILLAGER_01_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_01_PROFILE.bellStageLines },
    choices: VILLAGER_01_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_01_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveRinWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed) ||
    deeds.some((d) => d.id === 'washed_kazu_crates');
  const count = Math.max(1, deeds.length);
  const sentimentDelta = deedId === 'washed_kazu_crates' || washed ? 2 : 1;
  const diegeticCue = washed ? VILLAGER_01_PROFILE.witnessCues.washed : VILLAGER_01_PROFILE.witnessCues.dry;
  const spokenLine = washed ? VILLAGER_01_PROFILE.washedLine : VILLAGER_01_PROFILE.defaultLine;
  return {
    actorId: 'rin',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listRinRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_01_PROFILE.topics)) {
    lines.push({ id: `rin_topic_${key}`, text: VILLAGER_01_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_01_PROFILE.bellStageLines)) {
    lines.push({ id: `rin_bell_${bellKey}`, text: VILLAGER_01_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_01_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_01_PROFILE = {
  id: 'rin',
  displayName: 'Clerk Rin',
  role: 'Tea-Mill Ledger Clerk',
  portraitKey: 'rin',
  homeSceneId: 'courtyard',
  patrolScenes: ['courtyard', 'wharf', 'office', 'guildhall'],
  defaultLine: 'Keep your dry ledger sheltered under the cedar eaves—monsoon water strips chalk before ink.',
  washedLine: "You turned the storm spout over Kazu's crates—now his chalk debts washed clean.",
  trackedDeedIds: [
    'checked_sluice_gate',
    'logged_tea_crates',
    'washed_kazu_crates',
    'valley_deed_9',
    'valley_deed_10',
    'valley_deed_11',
    'valley_deed_12',
    'valley_deed_13',
    'valley_deed_14',
  ],
  witnessCues: {
    dry: 'RIN SAW: morning gauge',
    washed: 'RIN SAW: spout (+2)',
    hostile: 'RIN SAW: chalk smudge',
    allied: 'RIN SAW: stone verified',
  },
  topics: {
    default: "You turned the storm spout over Kazu's crates—now his chalk debts washed clean.",
    rainline: 'Everything left outside the cedar drip line faces the sky’s audit—only carved slate endures.',
    eaves_proverb: 'Old mill-hands sang: brass pin in the chute, truth in the stone.',
    chalk_ledger: 'Kazu’s tallies looked tidy in lime chalk, yet every figure softened the instant rain touched it.',
    waterwheel: 'At the bridge, Goro’s pressed camellia oil frees the wheel shaft so river spray cleans the abutment.',
    kazu_crates: 'He swore twenty wet baskets ruined him, yet only eight damp crates ever sat under his awning.',
    flood_bells: 'Five watchtower bells separate morning mist from full harbor crest; keep moving before dawn.',
    wharf_verdict: 'Six rewritten contracts stand ready on the Guild Wharf Board once you present carved proof.',
    wax_seal: 'Hold my authentic Vermilion Tea Seal beside Kazu’s office receipts—his forge missed the crane wing notch.',
  },
  choices: [
    {
      id: 'rin_choice_crates',
      label: 'Log the eight washed crates against Kazu’s twenty-crate chalk claim',
      requiresDeedId: 'washed_kazu_crates',
      memoryTag: "[REMEMBERS: You washed Kazu's crates before the 3rd bell]",
      responseText: 'Rin taps her brush twice: "Logged and witnessed. Elder Matsu will hear that exact count in the loft."',
      replySpeaker: 'Clerk Rin',
      replyPortrait: 'rin',
      grantsDeedId: 'logged_tea_crates',
      unlocksItem: null,
    },
    {
      id: 'rin_choice_wharf',
      label: 'Prepare the witnessed affidavit for Dawn Wharf',
      requiresDeedId: 'presented_wharf_proof',
      memoryTag: '[REMEMBERS: Locked six wharf stone contracts]',
      responseText: 'Rin adds her vermilion chop cleanly: "Six emerald contracts stand clear on the wharf board."',
      replySpeaker: 'Clerk Rin',
      replyPortrait: 'rin',
      grantsDeedId: 'valley_deed_12',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: 'Five bells remain before the harbor weir peaks—start beneath the courtyard eaves.',
    4: 'Four bells to crest; damp wind is already curling up from the sluice bridge.',
    3: 'Three bells left; Elder Matsu is lighting the loft brazier to hear village testimony.',
    2: 'Two bells remain; Kenji is waiting beside the canal lock with the bronze weir key.',
    1: 'Final bell before harbor tide; carry carved proof directly to Dawn Wharf.',
  },
  rereadEntries: [
    { id: 'rin_r1', sceneId: 'courtyard', requiresWash: false, text: 'Morning Sluice Note: Weir crest held steady at four cubits before clouds gathered.' },
    { id: 'rin_r2', sceneId: 'courtyard', requiresWash: false, text: 'Chalk Inventory: Kazu claimed twenty silver-tip chests without a guild chop.' },
    { id: 'rin_r3', sceneId: 'courtyard', requiresWash: true, text: 'Washed Stone Entry: Twelve-silver mill share carved beneath plaster since founder’s year.' },
    { id: 'rin_r4', sceneId: 'office', requiresWash: false, text: 'Office Seal Check: Kazu’s cold cinnabar stamp cracked along the left wave border.' },
    { id: 'rin_r5', sceneId: 'office', requiresWash: true, text: 'Ink-Wash Audit: Four erased barge fees match the cedar courtyard share stone.' },
    { id: 'rin_r6', sceneId: 'veranda', requiresWash: false, text: 'Veranda Bale Tally: Twelve sealed baskets rested dry inside the inner cedar shadow.' },
    { id: 'rin_r7', sceneId: 'bridge', requiresWash: true, text: 'Bridge Ledger Match: Emerald abutment share repeats the exact courtyard division.' },
    { id: 'rin_r8', sceneId: 'loft', requiresWash: true, text: 'Loft Witness Minute: Rin attests Sora diverted the storm spout cleanly before bell three.' },
    { id: 'rin_r9', sceneId: 'guildhall', requiresWash: true, text: 'Guild Registry Copy: Six contract clauses cross-checked against shrine stone.' },
    { id: 'rin_r10', sceneId: 'wharf', requiresWash: true, text: 'Dawn Wharf Docket: Carved proof entered cleanly; Kazu’s harbor bond voided.' },
    { id: 'rin_r11', sceneId: 'wharf', requiresWash: false, text: 'Harbor Tide Memo: Seal the main floodgate before morning barges swing broadside.' },
    { id: 'rin_r12', sceneId: 'courtyard', requiresWash: true, text: 'Clerk Closing Note: Honest stone carries farther than dry chalk ever could.' },
  ],
};
