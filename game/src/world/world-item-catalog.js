export function getWorldItemCatalog() {
  return { ...CATALOG_ITEMS };
}

export function getCatalogItemById(itemId) {
  return CATALOG_ITEMS[itemId] || null;
}

export function getActSatchelLoadout(sceneId) {
  const keys = ACT_LOADOUTS[sceneId] || ACT_LOADOUTS.courtyard;
  return keys.map((k) => ({ ...CATALOG_ITEMS[k] }));
}

const CATALOG_ITEMS = {
  brass_pin: {
    id: 'brass_pin',
    name: 'Brass Pin',
    shortLabel: 'Brass Pin',
    badgeColor: '#f6c74d',
    useHint: 'Locks pivoted bamboo rain-chutes into the river notch.',
    inspectText: 'Forged river-guild brass pin engraved with the mill’s high-water mark.',
  },
  vermilion_seal: {
    id: 'vermilion_seal',
    name: 'Tea Seal',
    shortLabel: 'Tea Seal',
    badgeColor: '#df4833',
    useHint: 'Certifies vault inventory tallies under dry cedar.',
    inspectText: 'Cinnabar-red wax stamp carried by Tea-Mill Guild inspectors.',
  },
  jade_token: {
    id: 'jade_token',
    name: 'Jade Token',
    shortLabel: 'Jade Token',
    badgeColor: '#38d9a9',
    useHint: 'Matches carved green stone share markers.',
    inspectText: 'Hexagonal river-jade token cut to fit bridge abutment recesses.',
  },
  dry_ledger: {
    id: 'dry_ledger',
    name: 'Dry Ledger',
    shortLabel: 'Dry Ledger',
    badgeColor: '#d8c59e',
    useHint: 'Compares dry paper claims against washed stone contracts.',
    inspectText: 'Oiled-cloth pocket ledger kept bone-dry inside Sora’s ochre cape.',
  },
  amber_flask: {
    id: 'amber_flask',
    name: 'Amber Oil Flask',
    shortLabel: 'Amber Oil Flask',
    badgeColor: '#f29e38',
    useHint: 'Lubricates seized cedar sluice-wheel bearings.',
    inspectText: 'Pressed camellia oil warmed over the sorting-loft charcoal brazier.',
  },
  mill_gear_key: {
    id: 'mill_gear_key',
    name: 'Mill Gear Key',
    shortLabel: 'Mill Gear Key',
    badgeColor: '#9db4bd',
    useHint: 'Engages waterwheel shaft pawls on the bridge.',
    inspectText: 'Iron spline key stamped with Elder Matsu’s workshop mark.',
  },
  river_charter: {
    id: 'river_charter',
    name: 'River Charter',
    shortLabel: 'River Charter',
    badgeColor: '#e7ddc4',
    useHint: 'Cites original monsoon floodgate bylaws.',
    inspectText: 'Stitched hemp parchment listing pre-storm tea barge rights.',
  },
  guild_seal: {
    id: 'guild_seal',
    name: 'Guild Master Seal',
    shortLabel: 'Guild Seal',
    badgeColor: '#ffd059',
    useHint: 'Authorizes final contract rulings at Dawn Wharf.',
    inspectText: 'Heavy brass-and-crimson seal entrusted by Elder Matsu.',
  },
  ledger_slab: {
    id: 'ledger_slab',
    name: 'Carved Debt Slab',
    shortLabel: 'Carved Slab',
    badgeColor: '#5bf5c4',
    useHint: 'Proves washed stone contracts at the Guild Wharf Board.',
    inspectText: 'Emerald-inlaid stone rubbing matching the courtyard wall.',
  },
  weir_key: {
    id: 'weir_key',
    name: 'Weir Key',
    shortLabel: 'Weir Key',
    badgeColor: '#e6b84c',
    useHint: 'Unlocks and seals the main harbor floodgate wheel.',
    inspectText: 'Cast bronze weir key tempered against river salt.',
  },
  signed_affidavit: {
    id: 'signed_affidavit',
    name: 'Signed Affidavit',
    shortLabel: 'Affidavit',
    badgeColor: '#f2e8d2',
    useHint: 'Backs stone proof with Clerk Rin and Matsu testimony.',
    inspectText: 'Witnessed statement bearing ink chops from three tea-mill clerks.',
  },
};

const ACT_LOADOUTS = {
  courtyard: ['brass_pin', 'vermilion_seal', 'jade_token', 'dry_ledger'],
  bridge: ['amber_flask', 'jade_token', 'mill_gear_key', 'river_charter'],
  loft: ['brass_pin', 'amber_flask', 'jade_token', 'dry_ledger'],
  wharf: ['guild_seal', 'ledger_slab', 'weir_key', 'signed_affidavit'],
};
