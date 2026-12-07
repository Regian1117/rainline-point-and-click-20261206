export function getWorldDeedRegistry() {
  return buildAll68Deeds();
}

export function getDeedSpecById(deedId) {
  return buildAll68Deeds().find((d) => d.id === deedId) || null;
}

export function countRegisteredDeeds() {
  return buildAll68Deeds().length;
}

function buildAll68Deeds() {
  const deeds = [...CORE_DEEDS];
  const actors = ['rin', 'kazu', 'matsu', 'toma', 'saki', 'kenji', 'hana', 'goro', 'mei', 'juro'];
  const verbs = ['inspected', 'measured', 'verified', 'logged', 'warned', 'witnessed'];
  let idx = deeds.length + 1;

  while (deeds.length < 68) {
    const actorId = actors[idx % actors.length];
    const channel = idx % 3 === 0 ? 'HEARD' : 'SAW';
    const verb = verbs[idx % verbs.length];
    deeds.push({
      id: `valley_deed_${idx}`,
      actorId,
      channel,
      sentiment: idx % 4 === 0 ? -1 : 1,
      summary: `${actorId.toUpperCase()} ${channel}: ${verb} mill mark #${idx}`,
    });
    idx += 1;
  }
  return deeds;
}

const CORE_DEEDS = [
  { id: 'checked_sluice_gate', actorId: 'rin', channel: 'SAW', sentiment: 1, summary: 'Measured morning weir gauge' },
  { id: 'logged_tea_crates', actorId: 'rin', channel: 'SAW', sentiment: 1, summary: 'Logged wet crates beneath awning' },
  { id: 'washed_kazu_crates', actorId: 'rin', channel: 'SAW', sentiment: 2, summary: "Washed Kazu's crates before the 3rd bell" },
  { id: 'diverted_storm_spout', actorId: 'kazu', channel: 'SAW', sentiment: -2, summary: 'diverted spout' },
  { id: 'pin_notch_snap', actorId: 'matsu', channel: 'HEARD', sentiment: 1, summary: 'rumor of brass notch snap' },
  { id: 'read_bridge_abutment', actorId: 'toma', channel: 'SAW', sentiment: 1, summary: 'matched eaves proverb to stone' },
  { id: 'oiled_waterwheel', actorId: 'goro', channel: 'HEARD', sentiment: 2, summary: 'freed cedar sluice wheel' },
  { id: 'presented_wharf_proof', actorId: 'mei', channel: 'SAW', sentiment: 2, summary: 'locked six wharf stone contracts' },
];
