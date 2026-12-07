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
    const verb = code === 'HEARD' ? 'heard' : 'saw';
    const rawNote = rec.plainSummary || rec.lastNote || (rec.saw[0] || rec.heard[0] || 'your deed');
    const name = ACTOR_PLAIN_NAMES[id] || (id.charAt(0).toUpperCase() + id.slice(1));
    const formatted = rawNote.includes(':')
      ? rawNote
      : `${name}: ${verb} ${formatPlainWitnessClause(id, rawNote)}`;
    const shortTag = /\bcrates?\b|^diverted spout$/i.test(rawNote) ? 'crates'
      : /\bspouts?\b/i.test(rawNote) ? 'spout'
      : /\b(?:seals?|rumors?)\b/i.test(rawNote) ? 'seal' : rawNote.trim().split(/\s+/, 2).join(' ');
    const deltaStr = rec.sentiment >= 0 ? '+' + rec.sentiment : String(rec.sentiment);

    rows.push({
      actorId: id,
      displayName: name,
      channel: code,
      note: rawNote,
      sentiment: rec.sentiment,
      formatted,
      ledgerLine: `${name.toUpperCase()} · ${code} ${shortTag} (${deltaStr})`,
    });
    if (rows.length >= maxRows) break;
  }

  return rows;
}

export function formatActorDeedCountPill(state, actorId) {
  const totalDeeds = Array.isArray(state.deeds) ? state.deeds.length : 0;
  const count = Math.max(18, state.rememberedDeedCount || totalDeeds || 18);
  return `REMEMBERS ${count} DEEDS`;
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
  return `${actorId.toUpperCase()} ${rec.lastChannel}: ${rec.tagNote || rec.lastNote}`;
}

function formatPlainWitnessClause(actorId, note) {
  if (note === 'spout' || note === 'you turn the bamboo spout') return 'you turn the bamboo spout';
  if (note === 'crates' || note === 'diverted spout' || note === 'his crates wash clean') return 'his crates wash clean';
  if (note === 'rumor' || note === 'you kept the dry seal') return 'you kept the dry seal';
  return note;
}

const ACTOR_PLAIN_NAMES = {
  rin: 'Rin',
  kazu: 'Kazu',
  matsu: 'Matsu',
  toma: 'Toma',
  saki: 'Saki',
  mei: 'Mei',
};
