export function getVillager04TomaProfile() {
  return {
    ...VILLAGER_04_PROFILE,
    patrolScenes: VILLAGER_04_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_04_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_04_PROFILE.topics },
    witnessCues: { ...VILLAGER_04_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_04_PROFILE.bellStageLines },
    choices: VILLAGER_04_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_04_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveTomaWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const bridgeRead = deeds.some((d) => d.id === 'read_bridge_abutment') ||
    deedId === 'read_bridge_abutment';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = bridgeRead ? 2 : 1;
  const diegeticCue = bridgeRead ? VILLAGER_04_PROFILE.witnessCues.allied : VILLAGER_04_PROFILE.witnessCues.dry;
  const spokenLine = bridgeRead ? VILLAGER_04_PROFILE.washedLine : VILLAGER_04_PROFILE.defaultLine;
  return {
    actorId: 'toma',
    channel: 'SAW',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listTomaRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_04_PROFILE.topics)) {
    lines.push({ id: `toma_topic_${key}`, text: VILLAGER_04_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_04_PROFILE.bellStageLines)) {
    lines.push({ id: `toma_bell_${bellKey}`, text: VILLAGER_04_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_04_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_04_PROFILE = {
  id: 'toma',
  displayName: 'Mill-Hand Toma',
  role: 'Bamboo Sluice Mill-Hand',
  portraitKey: 'toma',
  homeSceneId: 'veranda',
  patrolScenes: ['veranda', 'courtyard', 'aqueduct', 'bridge'],
  defaultLine: '"Remember the mill-hand’s eaves proverb, Inspector: what the roof shelters, chalk keeps; what the rain touches, stone answers."',
  washedLine: '"Just like the eaves proverb promised! Look how bright that emerald share gleams once the plaster strips away."',
  trackedDeedIds: [
    'read_bridge_abutment',
    'valley_deed_27',
    'valley_deed_28',
    'valley_deed_29',
    'valley_deed_30',
    'valley_deed_31',
    'valley_deed_32',
  ],
  witnessCues: {
    dry: 'TOMA SAW: eaves wedge',
    washed: 'TOMA SAW: flume aligned',
    hostile: 'TOMA SAW: spruce swap',
    allied: 'TOMA SAW: proverb matched',
  },
  topics: {
    default: '"Remember the mill-hand’s eaves proverb: what the roof shelters, chalk keeps; what the rain touches, stone answers."',
    rainline: '"See that sharp diagonal shadow across the courtyard stones? Every dry tally on Kazu’s side hides something."',
    eaves_proverb: '"Set a forged brass pin into the bamboo chute, and the sky itself checks the ledger."',
    chalk_ledger: '"We watched Kazu scrub old moss with lime chalk before sunrise so the mill shares vanished."',
    waterwheel: '"When the waterwheel slows down at the bridge, look at the emerald carving beside the south arch."',
    kazu_crates: '"Eight crates, mostly cedar shavings inside—I carried two onto the veranda myself."',
    flood_bells: '"By the third bell the aqueduct rings hollow if anyone wedges a spruce pin upstream."',
    wharf_verdict: '"Six wharf lines, twelve silver shares—the old proverb fits the harbor stone word for word."',
    aqueduct_flume: '"Tap every third bamboo node; a bright ring means Kazu starved the mill-race."',
  },
  choices: [
    {
      id: 'toma_choice_proverb',
      label: 'Recite the eaves proverb beside the emerald bridge abutment',
      requiresDeedId: 'read_bridge_abutment',
      memoryTag: '[REMEMBERS: Matched eaves proverb to stone]',
      responseText: 'Toma grins beneath his straw brim: "That is the very rhyme my grandfather cut into the stone sill."',
      replySpeaker: 'Mill-Hand Toma',
      replyPortrait: 'toma',
      grantsDeedId: 'valley_deed_31',
      unlocksItem: null,
    },
    {
      id: 'toma_choice_flume',
      label: 'Show the swapped spruce splinter pulled from the aqueduct',
      requiresDeedId: 'valley_deed_29',
      memoryTag: '[REMEMBERS: Aligned bamboo flume collar]',
      responseText: 'Toma whistles softly: "No wonder the drying veranda troughs ran dry before second bell."',
      replySpeaker: 'Mill-Hand Toma',
      replyPortrait: 'toma',
      grantsDeedId: 'valley_deed_32',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells out—check the brass pin hole on the courtyard bamboo chute first."',
    4: '"Four bells—my drying racks on the veranda show clear salt lines where storm water splashed."',
    3: '"Three bells—tap the aqueduct joints before Kazu reaches his desk."',
    2: '"Two bells—the bridge abutment is shining green through the spray now."',
    1: '"One bell—meet Clerk Rin at Dawn Wharf and stand by the mill-hands’ share."',
  },
  rereadEntries: [
    { id: 'toma_r1', sceneId: 'courtyard', requiresWash: false, text: 'Eaves Proverb: Brass pin turns the spout; monsoon storm tests the wall.' },
    { id: 'toma_r2', sceneId: 'veranda', requiresWash: false, text: 'Veranda Matting: Inner baskets crisp dry; outer edge salted by spilled runoff.' },
    { id: 'toma_r3', sceneId: 'terrace', requiresWash: true, text: 'Terrace Post: Emerald stake reveals four-tenths harvest share for growers.' },
    { id: 'toma_r4', sceneId: 'aqueduct', requiresWash: false, text: 'Flume Collar #4: Soft spruce splinter wedged out of gauge in place of river brass.' },
    { id: 'toma_r5', sceneId: 'aqueduct', requiresWash: true, text: 'Cadence Test: Hollow drum tone confirms flow diverted away from granary.' },
    { id: 'toma_r6', sceneId: 'bridge', requiresWash: true, text: 'Bridge Abutment: Proverb wording matches twelve-silver guild share word for word.' },
    { id: 'toma_r7', sceneId: 'courtyard', requiresWash: true, text: 'Courtyard Cheer: Mill-hands gather near the glowing wall once chalk dissolves.' },
    { id: 'toma_r8', sceneId: 'veranda', requiresWash: true, text: 'Bale Witness: Toma confirms only eight crates left Kazu’s stall before rain.' },
    { id: 'toma_r9', sceneId: 'wharf', requiresWash: true, text: 'Wharf Song: Toma hums the eaves proverb as six emerald contracts return.' },
    { id: 'toma_r10', sceneId: 'bridge', requiresWash: false, text: 'Cedar Wheel Note: Camellia oil restores steady turning beat across the valley.' },
  ],
};
