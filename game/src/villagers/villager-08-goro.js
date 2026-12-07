export function getVillager08GoroProfile() {
  return {
    ...VILLAGER_08_PROFILE,
    patrolScenes: VILLAGER_08_PROFILE.patrolScenes.slice(),
    trackedDeedIds: VILLAGER_08_PROFILE.trackedDeedIds.slice(),
    topics: { ...VILLAGER_08_PROFILE.topics },
    witnessCues: { ...VILLAGER_08_PROFILE.witnessCues },
    bellStageLines: { ...VILLAGER_08_PROFILE.bellStageLines },
    choices: VILLAGER_08_PROFILE.choices.map((c) => ({ ...c })),
    rereadEntries: VILLAGER_08_PROFILE.rereadEntries.map((r) => ({ ...r })),
  };
}

export function resolveGoroWitnessReaction(state, deedId = '') {
  const deeds = Array.isArray(state && state.deeds) ? state.deeds : [];
  const wheelOiled = deeds.some((d) => d.id === 'oiled_waterwheel') || deedId === 'oiled_waterwheel';
  const count = Math.max(1, deeds.length);
  const sentimentDelta = wheelOiled ? 2 : 1;
  const diegeticCue = wheelOiled ? VILLAGER_08_PROFILE.witnessCues.allied : VILLAGER_08_PROFILE.witnessCues.dry;
  const spokenLine = wheelOiled ? VILLAGER_08_PROFILE.washedLine : VILLAGER_08_PROFILE.defaultLine;
  return {
    actorId: 'goro',
    channel: 'HEARD',
    sentimentDelta,
    diegeticCue,
    spokenLine,
    remembersCount: count,
  };
}

export function listGoroRereadDialogue(state = null) {
  const washed = Boolean(state && state.cascade && state.cascade.chalkWashed);
  const lines = [];
  for (const key of Object.keys(VILLAGER_08_PROFILE.topics)) {
    lines.push({ id: `goro_topic_${key}`, text: VILLAGER_08_PROFILE.topics[key] });
  }
  for (const bellKey of Object.keys(VILLAGER_08_PROFILE.bellStageLines)) {
    lines.push({ id: `goro_bell_${bellKey}`, text: VILLAGER_08_PROFILE.bellStageLines[bellKey] });
  }
  for (const entry of VILLAGER_08_PROFILE.rereadEntries) {
    if (!entry.requiresWash || washed) {
      lines.push({ id: entry.id, sceneId: entry.sceneId, text: entry.text });
    }
  }
  return lines;
}

const VILLAGER_08_PROFILE = {
  id: 'goro',
  displayName: 'Roaster Goro',
  role: 'Kiln & Charcoal Roaster',
  portraitKey: 'goro',
  homeSceneId: 'roastery',
  patrolScenes: ['roastery', 'kiln', 'bridge', 'loft'],
  defaultLine: '"Cold camellia oil clings stiff as winter pitch—warm the amber flask over my brazier first."',
  washedLine: '"Hear that cedar waterwheel singing again? Nothing beats warm camellia oil on river bearings."',
  trackedDeedIds: [
    'oiled_waterwheel',
    'valley_deed_51',
    'valley_deed_52',
    'valley_deed_53',
    'valley_deed_54',
    'valley_deed_55',
    'valley_deed_56',
  ],
  witnessCues: {
    dry: 'GORO HEARD: stiff wheel',
    washed: 'GORO HEARD: steam ink',
    hostile: 'GORO HEARD: cold flue',
    allied: 'GORO HEARD: wheel freed',
  },
  topics: {
    default: '"Cold camellia oil clings stiff as winter pitch—warm the amber flask over my brazier first."',
    rainline: '"Limewash peels cleanly off fired kiln brick the minute damp storm water creeps down the flue."',
    eaves_proverb: '"Roasters say: charcoal smoke tells the truth of wood; kettle steam tells the truth of rice ink."',
    chalk_ledger: '"Under the kiln cellar whitewash sat eight hundred catties stamped by Elder Matsu himself."',
    waterwheel: '"Splash warm oil onto the bridge shaft, then engage Matsu’s spline key so the paddles turn true."',
    kazu_crates: '"My cellar oil jar stayed sealed tight—not a drop spilled, whatever Kazu claimed."',
    flood_bells: '"Three bells—hearth charcoal burns hottest now, just right for steaming hidden parchment ink."',
    wharf_verdict: '"Carry Matsu’s steamed endorsement right down to Dawn Wharf alongside the debt slab."',
    brazier_steam: '"Hold old parchment three fingers above the copper kettle; hidden rice ink blooms dark brown."',
  },
  choices: [
    {
      id: 'goro_choice_wheel',
      label: 'Report that warm camellia oil freed the cedar sluice wheel',
      requiresDeedId: 'oiled_waterwheel',
      memoryTag: '[REMEMBERS: Freed cedar sluice wheel]',
      responseText: 'Goro laughs beside his pans: "Thought so! I heard the paddles splash clear from up here in the roastery."',
      replySpeaker: 'Roaster Goro',
      replyPortrait: 'goro',
      grantsDeedId: 'valley_deed_55',
      unlocksItem: null,
    },
    {
      id: 'goro_choice_steam',
      label: 'Steam the River Charter above the roastery kettle',
      requiresDeedId: 'valley_deed_54',
      memoryTag: '[REMEMBERS: Steamed hidden rice-ink charter]',
      responseText: 'Goro leans closer: "Look at Elder Matsu’s handwriting—Clerk Rin was named harbor trustee months ago."',
      replySpeaker: 'Roaster Goro',
      replyPortrait: 'goro',
      grantsDeedId: 'valley_deed_56',
      unlocksItem: null,
    },
  ],
  bellStageLines: {
    5: '"Five bells—kiln flue is still cooling from yesterday’s pine firing."',
    4: '"Four bells—west cellar brick shows cold dampness seeping from the diverted courtyard drain."',
    3: '"Three bells—warm your amber flask here before crossing down to the bridge wheel."',
    2: '"Two bells—tea steam woke Matsu’s rice-ink charter endorsement cleanly."',
    1: '"Dawn bell—hearth fires stay banked while we walk down to Dawn Wharf."',
  },
  rereadEntries: [
    { id: 'goro_r1', sceneId: 'kiln', requiresWash: false, text: 'Kiln Flue Note: West brick damper turned cold from diverted rainwater.' },
    { id: 'goro_r2', sceneId: 'kiln', requiresWash: true, text: 'Brick Tally: Fired clay stamp proves eight hundred catties roasted under guild chop.' },
    { id: 'goro_r3', sceneId: 'roastery', requiresWash: false, text: 'Brazier Press: Camellia oil warmed to clear amber glow beside pan two.' },
    { id: 'goro_r4', sceneId: 'roastery', requiresWash: true, text: 'Rice-Ink Charter: Matsu named Rin interim wharf trustee ahead of monsoon season.' },
    { id: 'goro_r5', sceneId: 'bridge', requiresWash: true, text: 'Wheel Bearing: Warmed oil freed cedar sluice shaft without splintering.' },
    { id: 'goro_r6', sceneId: 'kiln', requiresWash: false, text: 'Ash Jar Seal: Stoneware jar #2 kept intact vermilion wax impression.' },
    { id: 'goro_r7', sceneId: 'roastery', requiresWash: false, text: 'Roast Bin Check: First-flush harvest rests dry and fragrant.' },
    { id: 'goro_r8', sceneId: 'loft', requiresWash: true, text: 'Loft Witness: Goro heard waterwheel resume steady cadence from hearth window.' },
    { id: 'goro_r9', sceneId: 'wharf', requiresWash: true, text: 'Wharf Hearing: Goro vouches for steamed charter authenticity before guild.' },
    { id: 'goro_r10', sceneId: 'roastery', requiresWash: true, text: 'Post-Storm Roast: Fresh pine coals crackle for autumn’s second harvest.' },
  ],
};
