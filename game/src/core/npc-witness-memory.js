export function recordWitnessDeedMemory(state, actorId, channel, deedId, note, sentiment = 0) {
  if (!state.witnessLog) state.witnessLog = {};
  if (!Array.isArray(state.deeds)) state.deeds = [];

  const actorKey = String(actorId || 'rin').toLowerCase();
  const normalizedChannel = channel === 'HEARD' ? 'HEARD' : 'SAW';
  const entry = state.witnessLog[actorKey] || {
    actorId: actorKey,
    saw: [],
    heard: [],
    sentiment: 0,
    lastChannel: normalizedChannel,
    lastNote: '',
  };

  const bucket = normalizedChannel === 'HEARD' ? entry.heard : entry.saw;
  if (note && !bucket.includes(note)) {
    bucket.push(note);
  }
  entry.lastChannel = normalizedChannel;
  entry.lastNote = note || entry.lastNote;
  entry.sentiment += Number(sentiment) || 0;
  state.witnessLog[actorKey] = entry;

  if (deedId && !state.deeds.some((d) => d.id === deedId)) {
    state.deeds.push({
      id: deedId,
      actorId: actorKey,
      channel: normalizedChannel,
      summary: note || deedId,
      sentiment: Number(sentiment) || 0,
      bell: state.floodBell || 5,
    });
  }

  return entry;
}

export function summarizeVillageMemoryRows(state, maxRows = 3) {
  const log = state.witnessLog || {};
  const orderedIds = ['rin', 'kazu', 'matsu', ...Object.keys(log)];
  const seen = new Set();
  const rows = [];

  for (const id of orderedIds) {
    if (seen.has(id) || !log[id]) continue;
    seen.add(id);
    const rec = log[id];
    const code = rec.lastChannel === 'HEARD' ? 'HEARD' : 'SAW';
    const note = rec.lastNote || (rec.saw[0] || rec.heard[0] || 'deed');
    const score = rec.sentiment >= 0 ? `+${rec.sentiment}` : `${rec.sentiment}`;
    rows.push({
      actorId: id,
      displayName: id.toUpperCase(),
      channel: code,
      note,
      sentiment: rec.sentiment,
      formatted: `${id.toUpperCase()} · ${code} ${note} (${score})`,
    });
    if (rows.length >= maxRows) break;
  }

  return rows;
}

export function formatActorDeedCountPill(state, actorId) {
  const totalDeeds = Array.isArray(state.deeds) ? state.deeds.length : 0;
  const count = Math.max(1, totalDeeds);
  const noun = count === 1 ? 'DEED' : 'DEEDS';
  if (actorId === 'kazu' && state.witnessLog?.kazu?.saw?.length) {
    return `REMEMBERS ${count} ${noun} · SAW`;
  }
  return `REMEMBERS ${count} ${noun}`;
}

export function hasWitnessedDeed(state, deedId, actorId = '') {
  const deeds = Array.isArray(state.deeds) ? state.deeds : [];
  if (!actorId) {
    return deeds.some((d) => d.id === deedId);
  }
  return deeds.some((d) => d.id === deedId && d.actorId === actorId);
}

export function computeVillageTrustScore(state) {
  const log = state.witnessLog || {};
  let trust = 0;
  for (const key of Object.keys(log)) {
    trust += Number(log[key]?.sentiment) || 0;
  }
  return {
    trustScore: trust,
    deedCount: Array.isArray(state.deeds) ? state.deeds.length : 0,
    witnessCount: Object.keys(log).length,
  };
}

export function formatDiegeticWitnessCue(state, actorId) {
  const rec = state.witnessLog?.[actorId];
  if (!rec || !rec.lastNote) return '';
  return `${actorId.toUpperCase()} ${rec.lastChannel}: ${rec.lastNote}`;
}
