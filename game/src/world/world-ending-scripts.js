export function getWorldEndingScripts() {
  return { ...ENDING_SCRIPTS };
}

export function getEndingScriptByBranch(branchKey) {
  return ENDING_SCRIPTS[branchKey] || ENDING_SCRIPTS.ending_carved_restitution;
}

export function listAllEndingRequirements() {
  return Object.values(ENDING_SCRIPTS).map((entry) => ({
    id: entry.id,
    title: entry.title,
    requiresWash: entry.requiresWash,
    minDeeds: entry.minDeeds,
  }));
}

const ENDING_SCRIPTS = {
  ending_carved_restitution: {
    id: 'ending_carved_restitution',
    title: 'Carved Stone Restitution',
    requiresWash: true,
    minDeeds: 4,
    summary: 'Six emerald guild contracts stand verified at Dawn Wharf while the sealed weir saves the tea harvest.',
    epilogue: 'Clerk Rin posts the restored shares as morning sun breaks over the cedar valley.',
  },
  ending_flooded_reckoning: {
    id: 'ending_flooded_reckoning',
    title: 'Monsoon Reckoning',
    requiresWash: true,
    minDeeds: 2,
    summary: 'Broker Kazu retreats upriver after the washed crates expose his forged chalk wall.',
    epilogue: 'Elder Matsu awards provisional river stewardship to the mill-hands until next harvest.',
  },
  ending_quiet_cedar_truce: {
    id: 'ending_quiet_cedar_truce',
    title: 'Dry Eaves Truce',
    requiresWash: false,
    minDeeds: 3,
    summary: 'Both chalk and stone tallies enter mediation without flooding the courtyard stall.',
    epilogue: 'Sora seals the weir on compromise terms, leaving whispered doubts beneath the eaves.',
  },
  ending_unsealed_drift: {
    id: 'ending_unsealed_drift',
    title: 'Unsealed Weir Drift',
    requiresWash: false,
    minDeeds: 0,
    summary: 'High river tide washes across the lower piers before all six wharf proofs are locked.',
    epilogue: 'The guild reconvenes after the fifth bell to salvage remaining ledger stones.',
  },
  ending_guild_charter_renewal: {
    id: 'ending_guild_charter_renewal',
    title: 'Guild Charter Renewal',
    requiresWash: true,
    minDeeds: 6,
    summary: 'Every valley witness signs the carved charter, expanding river shares across all six tea terraces.',
    epilogue: 'Dawn barges sail under cedar banners as the valley opens a clean ledger.',
  },
  ending_river_exile_verdict: {
    id: 'ending_river_exile_verdict',
    title: 'River Exile Verdict',
    requiresWash: true,
    minDeeds: 3,
    summary: 'Exposed by both courtyard stone and bridge abutment, Kazu forfeits his barge license.',
    epilogue: 'Clerk Rin and Mill-Hand Toma assume joint custody of the lower sluice.',
  },
};