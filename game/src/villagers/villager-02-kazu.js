export function getVillager02KazuProfile() {
  return {
    ...VILLAGER_02_PROFILE,
    patrolScenes: VILLAGER_02_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_02_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_02_PROFILE.topics },
    witnessCues: { ...VILLAGER_02_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_02_PROFILE.bellStageLines },
    choices: VILLAGER_02_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_02_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveKazuWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed) ||
    deeds.some((d) => d.id === 'diverted_storm_spout');
  const count = Math.max(1, deeds.length);
  const sentimentDelta = washed || deedId === 'diverted_storm_spout' ? -2 : -1;
  const diegeticCue = washed ? VILLAGER_02_PROFILE.witnessCues.washed : VILLAGER_02_PROFILE.witnessCues.dry;
  const spokenLine = washed ? VILLAGER_02_PROFILE.washedLine : VILLAGER_02_PROFILE.defaultLine;
  return {
    actorId: 'kazu',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listKazuRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_02_PROFILE.topics)) {
    lines.push({ id: `kazu_topic_${key}`, text: VILLAGER_02_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_02_PROFILE.bellStageLines)) {
    lines.push({ id: `kazu_bell_${bellKey}`, text: VILLAGER_02_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_02_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_02_PROFILE = {
  id: 'kazu',
  displayName: 'Broker Kazu',
  role: 'River Tea Broker',
  portraitKey: 'kazu',
  homeSceneId: 'bridge',
  patrolScenes: ['courtyard', 'bridge', 'office', 'wharf'],
  defaultLine: '"Keep that brass hook clear of my awning, Inspector—those crates hold high-grade leaf."',
  washedLine: '"You wedged that bamboo chute straight onto my stall! The elder will hear how you ruined dry freight."',
  trackedDeedIds: [
    'diverted_storm_spout',
    'valley_deed_15',
    'valley_deed_16',
    'valley_deed_17',
    'valley_deed_18',
    'valley_deed_19',
    'valley_deed_20',
  ],
  witnessCues: {
    dry: 'KAZU SAW: awning stall',
    washed: 'KAZU SAW: diverted spout',
    hostile: 'KAZU SAW: brass pin hook',
    allied: 'KAZU SAW: truce offered',
  },
  topics: {
    default: '"Keep that brass hook clear of my awning, Inspector—those crates hold high-grade leaf."',
    rainline: '"A clever broker builds under cedar rafters. Only fools store freight where gutters spill."',
    eaves_proverb: '"Mill-hands invent proverbs whenever rent falls due. Chalk settles faster than chisels."',
    chalk_ledger: '"Twenty chests logged in crisp white chalk—every clerk in the valley saw my figures."',
    waterwheel: '"That green stone under the bridge is ancient moss, nothing to do with this season’s toll."',
    kazu_crates: '"You deliberately swung the storm chute! Wait until Elder Matsu hears your brass hook snapped my cord."',
    flood_bells: '"Three bells or five, my barges clear the weir before your ink dries."',
    wharf_verdict: '"You bring stone rubbings to Dawn Wharf? Wait till the harbor guild weighs lost freight."',
    office_desk: '"Keep your spline key away from my desk drawer—those promissory slips were private surety."',
  },
  choices: [
    {
      id: 'kazu_choice_confront',
      label: 'Point to the glowing emerald share beneath the washed plaster',
      requiresDeedId: 'diverted_storm_spout',
      memoryTag: '[REMEMBERS: Diverted storm spout over Kazu crates]',
      responseText: 'Kazu steps back toward the bridge arch: "Carved or not, you still turned the spout—Matsu will judge us both."',
      replySpeaker: 'Broker Kazu',
      replyPortrait: 'kazu',
      grantsDeedId: 'valley_deed_16',
      unlocksItem: null,
    },
    {
      id: 'kazu_choice_crates',
      label: 'Ask why half his washed crates held cedar ballast stones',
      requiresDeedId: 'logged_tea_crates',
      memoryTag: '[REMEMBERS: Logged wet crates beneath awning]',
      responseText: 'Kazu tightens his cloak: "Weights steady a monsoon punt, Inspector—check Saki’s hull draught if you doubt it."',
      replySpeaker: 'Broker Kazu',
      replyPortrait: 'kazu',
      grantsDeedId: 'valley_deed_17',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells to storm crest—plenty of time to settle my dry chalk tally and move on."',
    4: '"Four bells already? Keep clear of the courtyard spout while my porters load."',
    3: '"Third bell—my crates are soaked, and every mill-hand on the ridge is staring at that wall."',
    2: '"Two bells left; I am heading to the office before your clerk drags out stone rubbings."',
    1: '"Dawn is breaking over the wharf—let Elder Matsu decide whose ink holds."',
  },
  rereadEntries: [
    { id: 'kazu_r1', sceneId: 'courtyard', requiresWash: false, text: 'Broker Claim: Twenty crates of imperial leaf stacked under dry cedar eaves.' },
    { id: 'kazu_r2', sceneId: 'courtyard', requiresWash: true, text: 'Broker Retort: Inspector Sora diverted storm runoff across my awning stall.' },
    { id: 'kazu_r3', sceneId: 'bridge', requiresWash: true, text: 'Archway Glare: Kazu refuses to look at the emerald share glowing on the stone pier.' },
    { id: 'kazu_r4', sceneId: 'office', requiresWash: false, text: 'Broker Margin Note: Four freight rebates scratched out ahead of third bell.' },
    { id: 'kazu_r5', sceneId: 'office', requiresWash: true, text: 'Desk Drawer Slip: Six mill-hand notes pledged to cover missing harbor tolls.' },
    { id: 'kazu_r6', sceneId: 'ferry', requiresWash: false, text: 'Ferry Slip: Kazu paid dawn toll for eight chests, not twenty.' },
    { id: 'kazu_r7', sceneId: 'aqueduct', requiresWash: true, text: 'Spruce Wedge: Swapped pin caused water to stall short of the granary sluice.' },
    { id: 'kazu_r8', sceneId: 'loft', requiresWash: true, text: 'Loft Rebuttal: Kazu insists wet chalk damage voids old guild shares.' },
    { id: 'kazu_r9', sceneId: 'wharf', requiresWash: true, text: 'Wharf Bond Void: Harbor registry strikes Kazu’s forged surcharge from the board.' },
    { id: 'kazu_r10', sceneId: 'wharf', requiresWash: false, text: 'Harbor Concession: Without storm wash, Kazu settles for partial chalk mediation.' },
    { id: 'kazu_r11', sceneId: 'guildhall', requiresWash: true, text: 'Guild Hearing Note: Kazu departs upriver before the fifth harbor bell.' },
  ],
};
