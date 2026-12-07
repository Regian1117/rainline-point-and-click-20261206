export function getVillager07HanaProfile() {
  return {
    ...VILLAGER_07_PROFILE,
    patrolScenes: VILLAGER_07_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_07_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_07_PROFILE.topics },
    witnessCues: { ...VILLAGER_07_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_07_PROFILE.bellStageLines },
    choices: VILLAGER_07_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_07_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveHanaWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const verandaSolved = deeds.some((d) => d.id === 'valley_deed_45' || d.id === 'valley_deed_46') ||
    deedId === 'valley_deed_45';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = verandaSolved ? 2 : 1;
  const diegeticCue = verandaSolved ? VILLAGER_07_PROFILE.witnessCues.allied : VILLAGER_07_PROFILE.witnessCues.dry;
  const spokenLine = verandaSolved ? VILLAGER_07_PROFILE.washedLine : VILLAGER_07_PROFILE.defaultLine;
  return {
    actorId: 'hana',
    channel: 'HEARD',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listHanaRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_07_PROFILE.topics)) {
    lines.push({ id: `hana_topic_${key}`, text: VILLAGER_07_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_07_PROFILE.bellStageLines)) {
    lines.push({ id: `hana_bell_${bellKey}`, text: VILLAGER_07_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_07_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_07_PROFILE = {
  id: 'hana',
  displayName: 'Tea-Sorter Hana',
  role: 'Terrace Tea-Sorter',
  portraitKey: 'hana',
  homeSceneId: 'terrace',
  patrolScenes: ['terrace', 'veranda', 'loft', 'alley'],
  defaultLine: '"Set every bamboo tray level by three fingers, Inspector—tilted slats invite storm splash inside."',
  washedLine: '"Twelve baskets stayed crisp dry under cedar while only Kazu’s outer wedge took storm spray."',
  trackedDeedIds: [
    'valley_deed_45',
    'valley_deed_46',
    'valley_deed_47',
    'valley_deed_48',
    'valley_deed_49',
    'valley_deed_50',
  ],
  witnessCues: {
    dry: 'HANA HEARD: rack tilt',
    washed: 'HANA HEARD: dry harvest',
    hostile: 'HANA HEARD: wet leaf lie',
    allied: 'HANA HEARD: sorter share',
  },
  topics: {
    default: '"Set every bamboo tray level by three fingers, Inspector—tilted slats invite storm splash inside."',
    rainline: '"Tea leaves tell the truth faster than ink: crisp curl means sheltered, dark salt ring means rain."',
    eaves_proverb: '"Sorter proverb: dry cedar keeps silver needles bright; crooked lanterns make shadows lie."',
    chalk_ledger: '"Kazu tried claiming half our terrace picking went sour, yet every roastery bin smells clean."',
    waterwheel: '"When the waterwheel spins steady, tea mist rises through the terrace bamboo mats evenly."',
    kazu_crates: '"Only someone hurrying in the dark knocks Tray Three six inches seaward."',
    flood_bells: '"Three bells left before sorting mats must come inside the warm loft."',
    wharf_verdict: '"Six guild clauses return four-tenths of the autumn flush back to terrace sorters."',
    lantern_shadow: '"Pin the swinging shop lantern straight in Lantern Alley to see where porters cut north."',
  },
  choices: [
    {
      id: 'hana_choice_leaves',
      label: 'Check the unspoiled first-flush tea trays against Kazu’s ruin claim',
      requiresDeedId: 'valley_deed_48',
      memoryTag: '[REMEMBERS: Audited unspoiled roastery harvest]',
      responseText: 'Hana smiles warmly: "Not a single leaf molded. Tell Elder Matsu our terrace harvest stands whole."',
      replySpeaker: 'Tea-Sorter Hana',
      replyPortrait: 'hana',
      grantsDeedId: 'valley_deed_49',
      unlocksItem: null,
    },
    {
      id: 'hana_choice_terrace',
      label: 'Pull the pine shim blocking the upper terrace gutter',
      requiresDeedId: 'valley_deed_46',
      memoryTag: '[REMEMBERS: Cleared terrace stone spillway]',
      responseText: 'Hana sighs with relief: "Water drains straight down to the rock channel again instead of flooding the steps."',
      replySpeaker: 'Tea-Sorter Hana',
      replyPortrait: 'hana',
      grantsDeedId: 'valley_deed_50',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells—morning harvest smells sweet along the drying veranda."',
    4: '"Four bells—someone wedged a loose pine shim under the upper terrace gutter."',
    3: '"Three bells—check the roastery harvest bins so no broker claims storm mold."',
    2: '"Two bells—lantern shadows in the alley point straight to Shed Seven."',
    1: '"One bell—sorters are gathering at Dawn Wharf to witness the restored guild share."',
  },
  rereadEntries: [
    { id: 'hana_r1', sceneId: 'veranda', requiresWash: false, text: 'Tray #3 Note: Loose cedar wedge tilted drying rack seaward before second bell.' },
    { id: 'hana_r2', sceneId: 'terrace', requiresWash: false, text: 'Terrace Spillway: Pine shim pulled cleanly from upper gutter beside row four.' },
    { id: 'hana_r3', sceneId: 'alley', requiresWash: true, text: 'Alley Lantern: Straightened iron ring throws shadow onto porter chalk mark.' },
    { id: 'hana_r4', sceneId: 'roastery', requiresWash: false, text: 'Harvest Grade: Silver-tip first flush dry, aromatic, and free of storm mold.' },
    { id: 'hana_r5', sceneId: 'loft', requiresWash: true, text: 'Loft Testimony: Hana heard sorters confirm twelve sealed baskets under cedar.' },
    { id: 'hana_r6', sceneId: 'terrace', requiresWash: true, text: 'Boundary Stake: Engraved share pledges four-tenths flush to terrace hands.' },
    { id: 'hana_r7', sceneId: 'veranda', requiresWash: true, text: 'Salt Ring Proof: Crisp inner mats disprove twenty-crate flood damage claim.' },
    { id: 'hana_r8', sceneId: 'wharf', requiresWash: true, text: 'Levy Restored: Sixth wharf contract returns tea levy directly to mill workers.' },
    { id: 'hana_r9', sceneId: 'alley', requiresWash: false, text: 'Lantern Proverb: Crooked rings cast crooked blame across wet flagstones.' },
    { id: 'hana_r10', sceneId: 'terrace', requiresWash: true, text: 'Morning Flush: Clear valley mist greets fresh autumn leaves on clean bamboo.' },
  ],
};
