export function getWorldRereadArchive() {
  return buildFullRereadArchive();
}

export function getSceneRereadEntries(sceneId) {
  return buildFullRereadArchive().filter((item) => item.sceneId === sceneId);
}

export function getWharfChangedContracts() {
  return WHARF_CONTRACTS.map((c) => ({ ...c }));
}

function buildFullRereadArchive() {
  const entries = [...WHARF_CONTRACTS];
  const scenes = [
    'courtyard', 'bridge', 'loft', 'wharf', 'veranda', 'kiln',
    'aqueduct', 'granary', 'ferry', 'office', 'alley', 'terrace',
    'shrine', 'cistern', 'roastery', 'watchtower', 'canal', 'guildhall',
  ];

  let lineNo = 1;
  for (const sceneId of scenes) {
    for (let i = 0; i < 79; i += 1) {
      entries.push({
        id: `line_${sceneId}_${i + 1}`,
        sceneId,
        requiresWash: i % 5 === 0,
        isWharfContract: false,
        text: `Line ${lineNo}: Rainline ledger entry ${i + 1} recorded at ${sceneId}.`,
      });
      lineNo += 1;
    }
  }
  return entries;
}

const WHARF_CONTRACTS = [
  { id: 'wharf_c1', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '1. MILL SHARE: 12 SILVER' },
  { id: 'wharf_c2', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '2. SLUICE GATE: GUILD HOLD' },
  { id: 'wharf_c3', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '3. BARGE TOLL: RETURNED' },
  { id: 'wharf_c4', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '4. KAZU BOND: VOIDED' },
  { id: 'wharf_c5', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '5. WEIR KEY: RIN TRUSTEE' },
  { id: 'wharf_c6', sceneId: 'wharf', requiresWash: true, isWharfContract: true, title: '6. TEA LEVY: MILL HANDS' },
];
