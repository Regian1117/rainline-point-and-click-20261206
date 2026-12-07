export function getVillager09MeiProfile() {
  return {
    ...VILLAGER_09_PROFILE,
    patrolScenes: VILLAGER_09_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_09_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_09_PROFILE.topics },
    witnessCues: { ...VILLAGER_09_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_09_PROFILE.bellStageLines },
    choices: VILLAGER_09_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_09_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveMeiWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const proofLocked = deeds.some((d) => d.id === 'presented_wharf_proof') ||
    deedId === 'presented_wharf_proof';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = proofLocked ? 2 : 1;
  const diegeticCue = proofLocked ? VILLAGER_09_PROFILE.witnessCues.allied : VILLAGER_09_PROFILE.witnessCues.dry;
  const spokenLine = proofLocked ? VILLAGER_09_PROFILE.washedLine : VILLAGER_09_PROFILE.defaultLine;
  return {
    actorId: 'mei',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listMeiRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_09_PROFILE.topics)) {
    lines.push({ id: `mei_topic_${key}`, text: VILLAGER_09_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_09_PROFILE.bellStageLines)) {
    lines.push({ id: `mei_bell_${bellKey}`, text: VILLAGER_09_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_09_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_09_PROFILE = {
  id: 'mei',
  displayName: 'Archivist Mei',
  role: 'Guild Stone Archivist',
  portraitKey: 'mei',
  homeSceneId: 'guildhall',
  patrolScenes: ['guildhall', 'shrine', 'alley', 'wharf'],
  defaultLine: '"Press dry paper onto washed emerald slate—every carved character belongs to the founders’ covenant."',
  washedLine: '"All six wharf stone contracts align character-for-character with the Guild Hall plinth and shrine riser."',
  trackedDeedIds: [
    'presented_wharf_proof',
    'valley_deed_57',
    'valley_deed_58',
    'valley_deed_59',
    'valley_deed_60',
    'valley_deed_61',
    'valley_deed_62',
  ],
  witnessCues: {
    dry: 'MEI SAW: shrine rubbing',
    washed: 'MEI SAW: emerald plinth',
    hostile: 'MEI SAW: forged clause',
    allied: 'MEI SAW: 6 wharf contracts',
  },
  topics: {
    default: '"Press dry paper onto washed emerald slate—every carved character belongs to the founders’ covenant."',
    rainline: '"Our valley founders carved law into stone knowing annual monsoons test every roof and promise."',
    eaves_proverb: '"When storm water reaches the third shrine riser, moss slips back and emerald vows shine."',
    chalk_ledger: '"Overwriting slate with lime plaster is an old trick—yet rain restores original chisels every time."',
    waterwheel: '"Look closely at the bridge rubbing; the very same stonemason cut both pier and guild hall."',
    kazu_crates: '"Even upside-down in an alley puddle, beam numerals never lie about where freight went."',
    flood_bells: '"Two bells remain—bring the Carved Debt Slab to the Guild Hall plinth before dawn assembly."',
    wharf_verdict: '"Six contracts rewritten at Dawn Wharf: Mill Share, Sluice Gate, Barge Toll, Kazu Bond, Weir Key, Tea Levy."',
    shrine_oath: '"The third shrine step explicitly forbids private harbor surcharges during flood bells."',
  },
  choices: [
    {
      id: 'mei_choice_rubbing',
      label: 'Match the shrine third-step rubbing to the Guild Hall plinth',
      requiresDeedId: 'valley_deed_60',
      memoryTag: '[REMEMBERS: Took rubbing of shrine oath stone]',
      responseText: 'Mei traces the jade script: "Exact chisel depth. Every clause on the Dawn Wharf board stands proven."',
      replySpeaker: 'Archivist Mei',
      replyPortrait: 'mei',
      grantsDeedId: 'valley_deed_61',
      unlocksItem: null,
    },
    {
      id: 'mei_choice_contracts',
      label: 'Enter the six carved emerald contracts into the Dawn Wharf docket',
      requiresDeedId: 'presented_wharf_proof',
      memoryTag: '[REMEMBERS: Locked six wharf stone contracts]',
      responseText: 'Mei closes the archive ledger: "Recorded permanently. Chalk cannot touch this valley’s shares again."',
      replySpeaker: 'Archivist Mei',
      replyPortrait: 'mei',
      grantsDeedId: 'valley_deed_62',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells—granary stone threshold still wears a thin coat of concealing lime."',
    4: '"Four bells—Lantern Alley puddle reflections point straight toward Shed Seven."',
    3: '"Three bells—monsoon runoff just washed moss clean off the third shrine riser."',
    2: '"Two bells—Guild Hall plinth awaits your Carved Debt Slab for final comparison."',
    1: '"First dawn light—six contracts shine emerald along the Guild Wharf Board."',
  },
  rereadEntries: [
    { id: 'mei_r1', sceneId: 'granary', requiresWash: true, text: 'Granary Sill: Twelve sacks monthly pledged in carved slate to widow mill-hands.' },
    { id: 'mei_r2', sceneId: 'alley', requiresWash: false, text: 'Puddle Mirror: Inverted roof sign in rainwater identifies Shed Seven storage.' },
    { id: 'mei_r3', sceneId: 'shrine', requiresWash: true, text: 'Shrine Riser #3: Monsoon bylaw bans private harbor tolls during storm bells.' },
    { id: 'mei_r4', sceneId: 'shrine', requiresWash: true, text: 'Stone Rubbing: Clean paper impression links shrine oath to courtyard debt wall.' },
    { id: 'mei_r5', sceneId: 'guildhall', requiresWash: true, text: 'Guild Plinth: Six restored clauses match across courtyard, bridge, and shrine.' },
    { id: 'mei_r6', sceneId: 'wharf', requiresWash: true, text: 'Wharf Contract 1-3: Mill Share 12 Silver, Sluice Gate Guild Hold, Barge Toll Returned.' },
    { id: 'mei_r7', sceneId: 'wharf', requiresWash: true, text: 'Wharf Contract 4-6: Kazu Bond Voided, Weir Key Rin Trustee, Tea Levy Mill Hands.' },
    { id: 'mei_r8', sceneId: 'guildhall', requiresWash: false, text: 'Archivist Note: Stonemason chop matches identical triangle chisel across valley.' },
    { id: 'mei_r9', sceneId: 'wharf', requiresWash: false, text: 'Affidavit Stamp: Mei adds archive chop beneath Clerk Rin and Elder Matsu.' },
    { id: 'mei_r10', sceneId: 'guildhall', requiresWash: true, text: 'Valley Chronicle: What rain washed off chalk stands forever in green stone.' },
  ],
};
