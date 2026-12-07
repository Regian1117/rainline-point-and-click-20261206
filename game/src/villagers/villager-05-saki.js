export function getVillager05SakiProfile() {
  return {
    ...VILLAGER_05_PROFILE,
    patrolScenes: VILLAGER_05_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_05_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_05_PROFILE.topics },
    witnessCues: { ...VILLAGER_05_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_05_PROFILE.bellStageLines },
    choices: VILLAGER_05_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_05_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveSakiWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const ferryChecked = deeds.some((d) => d.id === 'valley_deed_33' || d.id === 'valley_deed_34') ||
    deedId === 'valley_deed_33';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = ferryChecked ? 2 : 1;
  const diegeticCue = ferryChecked ? VILLAGER_05_PROFILE.witnessCues.allied : VILLAGER_05_PROFILE.witnessCues.dry;
  const spokenLine = ferryChecked ? VILLAGER_05_PROFILE.washedLine : VILLAGER_05_PROFILE.defaultLine;
  return {
    actorId: 'saki',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listSakiRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_05_PROFILE.topics)) {
    lines.push({ id: `saki_topic_${key}`, text: VILLAGER_05_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_05_PROFILE.bellStageLines)) {
    lines.push({ id: `saki_bell_${bellKey}`, text: VILLAGER_05_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_05_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_05_PROFILE = {
  id: 'saki',
  displayName: 'Ferrywoman Saki',
  role: 'Dawn River Ferrywoman',
  portraitKey: 'saki',
  homeSceneId: 'ferry',
  patrolScenes: ['ferry', 'wharf', 'alley', 'office'],
  defaultLine: '"A barge never lies about weight, Inspector—watch the cedar hull waterline, not a broker’s chalk."',
  washedLine: '"Eight chests crossed at first mist, and my notched alder stick says the same even in pouring rain."',
  trackedDeedIds: [
    'valley_deed_33',
    'valley_deed_34',
    'valley_deed_35',
    'valley_deed_36',
    'valley_deed_37',
    'valley_deed_38',
  ],
  witnessCues: {
    dry: 'SAKI SAW: hull draught',
    washed: 'SAKI SAW: eight chests',
    hostile: 'SAKI SAW: unpaid toll',
    allied: 'SAKI SAW: tally stick',
  },
  topics: {
    default: '"A barge never lies about weight, Inspector—watch the cedar hull waterline, not a broker’s chalk."',
    rainline: '"Mist hides the opposite bank, never a loaded hull’s draft mark."',
    eaves_proverb: '"River folk say: chalk washes off gunwales, notches stay in alder wood."',
    chalk_ledger: '"Kazu chalked twenty chests at his stall, yet he paid ferry toll for eight light crates."',
    waterwheel: '"When the mill wheel stops churning, silt piles fast right beside my lower pier."',
    kazu_crates: '"Green-dyed hemp cord snapped off one of his crates in Lantern Alley around the second bell."',
    flood_bells: '"Two bells left before the current turns ugly—keep your boots dry on the stone steps."',
    wharf_verdict: '"Bring my alder tally stick to Dawn Wharf if Kazu argues cargo weight."',
    river_charter: '"Pre-storm barge bylaws set flat harbor tolls—no broker holds private surcharge rights."',
  },
  choices: [
    {
      id: 'saki_choice_draught',
      label: 'Compare her alder tally stick against the River Charter bylaws',
      requiresDeedId: 'valley_deed_33',
      memoryTag: '[REMEMBERS: Checked ferry hull draught mark]',
      responseText: 'Saki flips the notched stick across her palm: "Eight cuts, crisp and plain. Use it at the wharf hearing."',
      replySpeaker: 'Ferrywoman Saki',
      replyPortrait: 'saki',
      grantsDeedId: 'valley_deed_36',
      unlocksItem: null,
    },
    {
      id: 'saki_choice_hemp',
      label: 'Match the green-dyed hemp cord found in Lantern Alley',
      requiresDeedId: 'valley_deed_35',
      memoryTag: '[REMEMBERS: Matched frayed green hemp strap]',
      responseText: 'Saki nods grimly: "Same coarse braid his porters hauled past the shrine corner."',
      replySpeaker: 'Ferrywoman Saki',
      replyPortrait: 'saki',
      grantsDeedId: 'valley_deed_37',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells—river runs calm enough to read every painted draft mark along the pilings."',
    4: '"Four bells—my morning punt rode two hands too high for twenty crates of tea."',
    3: '"Three bells—saw green hemp cords trailing up Lantern Alley toward Shed Seven."',
    2: '"Two bells—storm swell pushes against the ferry chain; tie fast before wharf crossing."',
    1: '"First dawn light—all harbor punts clear the pier while you lock the weir."',
  },
  rereadEntries: [
    { id: 'saki_r1', sceneId: 'ferry', requiresWash: false, text: 'Hull Draught Log: Punt rode three inches high against standard twenty-crate load.' },
    { id: 'saki_r2', sceneId: 'ferry', requiresWash: false, text: 'Alder Tally Stick: Eight deep knife notches carved cleanly at dawn departure.' },
    { id: 'saki_r3', sceneId: 'alley', requiresWash: true, text: 'Alley Cord Match: Frayed green hemp matches Kazu’s unloaded chest bindings.' },
    { id: 'saki_r4', sceneId: 'wharf', requiresWash: false, text: 'Barge Bylaw Note: Flat river toll binds all monsoon crossings regardless of cargo.' },
    { id: 'saki_r5', sceneId: 'office', requiresWash: true, text: 'Toll Receipt Gap: Paid ferry silver accounts for eight crates, never twenty.' },
    { id: 'saki_r6', sceneId: 'wharf', requiresWash: true, text: 'Harbor Witness: Saki backs Clerk Rin’s count before the dawn guild assembly.' },
    { id: 'saki_r7', sceneId: 'ferry', requiresWash: true, text: 'Mist Crossing: Rain washed lime smudges from ferry bollards down to bare cedar.' },
    { id: 'saki_r8', sceneId: 'alley', requiresWash: false, text: 'Porter Sighting: Two hired hands hurried north without lanterns before bell two.' },
    { id: 'saki_r9', sceneId: 'wharf', requiresWash: true, text: 'Charter Restored: Barge tolls return directly to valley ferry maintenance.' },
    { id: 'saki_r10', sceneId: 'ferry', requiresWash: true, text: 'Dawn Pier Calm: Sun glints across steady harbor water after weir sealing.' },
  ],
};
