export function getVillager03MatsuProfile() {
  return {
    ...VILLAGER_03_PROFILE,
    patrolScenes: VILLAGER_03_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_03_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_03_PROFILE.topics },
    witnessCues: { ...VILLAGER_03_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_03_PROFILE.bellStageLines },
    choices: VILLAGER_03_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_03_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveMatsuWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed) ||
    deeds.some((d) => d.id === 'washed_kazu_crates');
  const count = Math.max(1, deeds.length);
  const sentimentDelta = deedId === 'earned_guild_seal' ? 2 : washed ? 1 : 0;
  const diegeticCue = washed ? VILLAGER_03_PROFILE.witnessCues.washed : VILLAGER_03_PROFILE.witnessCues.dry;
  const spokenLine = washed ? VILLAGER_03_PROFILE.washedLine : VILLAGER_03_PROFILE.defaultLine;
  return {
    actorId: 'matsu',
    channel: 'HEARD',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listMatsuRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_03_PROFILE.topics)) {
    lines.push({ id: `matsu_topic_${key}`, text: VILLAGER_03_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_03_PROFILE.bellStageLines)) {
    lines.push({ id: `matsu_bell_${bellKey}`, text: VILLAGER_03_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_03_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_03_PROFILE = {
  id: 'matsu',
  displayName: 'Elder Matsu',
  role: 'Tea-Mill Guild Elder',
  portraitKey: 'matsu',
  homeSceneId: 'loft',
  patrolScenes: ['loft', 'roastery', 'guildhall', 'wharf'],
  defaultLine: '"Speak plainly, Inspector—did the storm ruin Kazu’s wares, or reveal his ink?"',
  washedLine: '"I heard the brass notch snap before the third bell. Show me stone washed honest, not paper promises."',
  trackedDeedIds: [
    'pin_notch_snap',
    'earned_guild_seal',
    'valley_deed_21',
    'valley_deed_22',
    'valley_deed_23',
    'valley_deed_24',
    'valley_deed_25',
    'valley_deed_26',
  ],
  witnessCues: {
    dry: 'MATSU HEARD: hearth quiet',
    washed: 'MATSU HEARD: rumor (+1)',
    hostile: 'MATSU HEARD: paper doubt',
    allied: 'MATSU HEARD: seal granted',
  },
  topics: {
    default: '"Speak plainly, Inspector—did the storm ruin Kazu’s wares, or reveal his ink?"',
    rainline: '"Rain divides every valley ledger in two: what fears the sky, and what was carved to keep."',
    eaves_proverb: '"We built cedar eaves wide enough for honest workers, never wide enough to hide a guild debt."',
    chalk_ledger: '"Dry paper in a pocket only proves what a clerk hoped before the clouds broke."',
    waterwheel: '"Carry my iron spline key down to the sluice bridge; once the wheel turns, the abutment clears."',
    kazu_crates: '"A broker crying over eight wet tea crates forgets the twelve guild shares carved beneath."',
    flood_bells: '"Three bells gone already. Weigh your words carefully before the harbor weir crests."',
    wharf_verdict: '"Take the Guild Master Seal down to Dawn Wharf and seal the weir once six contracts stand proved."',
    hearth_tea: '"Charcoal steam opens rice ink and loosens camellia oil; the roastery keeps older truths than chalk."',
  },
  choices: [
    {
      id: 'reply_paper_ledger',
      label: 'Show the dry paper ledger before the storm hit',
      requiresDeedId: '',
      memoryTag: '',
      responseText: 'Matsu shakes his head: "Dry paper only preserves the clerk’s fear. Bring me stone washed honest."',
      replySpeaker: 'Elder Matsu',
      replyPortrait: 'matsu',
      grantsDeedId: '',
      unlocksItem: null,
    },
    {
      id: 'reply_carved_stone',
      label: 'Cite the carved stone debt',
      requiresDeedId: 'washed_kazu_crates',
      memoryTag: "[REMEMBERS: You washed Kazu's crates before the 3rd bell]",
      responseText: 'Matsu sets down his pipe: "You let the storm prove what chalk concealed. Carry the Guild Seal to Dawn Wharf."',
      replySpeaker: 'Elder Matsu',
      replyPortrait: 'matsu',
      grantsDeedId: 'earned_guild_seal',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells before dawn tide; examine every gutter and waterwheel along the terrace."',
    4: '"Four bells remain; Goro’s hearth fire will warm oil for the seized bridge gear."',
    3: '"Third bell—I heard the brass chute pin click into place down in the courtyard."',
    2: '"Two bells left; take my Guild Master Seal and verify the six contracts at the wharf."',
    1: '"First light nears the harbor piers. Seal the weir cleanly, Inspector."',
  },
  rereadEntries: [
    { id: 'matsu_r1', sceneId: 'loft', requiresWash: false, text: 'Elder Counsel: Paper tallies bend to any wind; stone records outlive ten storms.' },
    { id: 'matsu_r2', sceneId: 'loft', requiresWash: true, text: 'Heard Rumor: Mill-hands heard the brass chute pin snap cleanly before the third bell.' },
    { id: 'matsu_r3', sceneId: 'loft', requiresWash: true, text: 'Loft Decree: Guild Master Seal granted to Inspector Sora for the dawn wharf hearing.' },
    { id: 'matsu_r4', sceneId: 'roastery', requiresWash: false, text: 'Hearth Secret: Matsu endorsed Rin’s trusteeship in steamed rice-water ink.' },
    { id: 'matsu_r5', sceneId: 'bridge', requiresWash: true, text: 'Spline Key Record: Workshop spline fits both the bridge pawl and canal lock tooth.' },
    { id: 'matsu_r6', sceneId: 'guildhall', requiresWash: true, text: 'Guild Plinth: Founder shares split twelve silver measures to the valley mill-hands.' },
    { id: 'matsu_r7', sceneId: 'wharf', requiresWash: true, text: 'Weir Closing: "What the rain washes, the river carries to dawn."' },
    { id: 'matsu_r8', sceneId: 'wharf', requiresWash: false, text: 'Truce Counsel: Mediation spares Kazu’s crates yet leaves whisperers under the eaves.' },
    { id: 'matsu_r9', sceneId: 'loft', requiresWash: false, text: 'Charcoal Note: Warm brazier ember reflects across oiled tea-sorting trays.' },
    { id: 'matsu_r10', sceneId: 'roastery', requiresWash: true, text: 'First-Flush Audit: Roastery harvest verified sound with zero flood spoilage.' },
    { id: 'matsu_r11', sceneId: 'wharf', requiresWash: true, text: 'Final Benediction: Sun warms cedar rafters across every terrace in the tea valley.' },
  ],
};
