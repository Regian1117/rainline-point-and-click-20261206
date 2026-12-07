export function getWorldSceneGraph() {
  return VALLEY_SCENES.map((scene) => ({
    ...scene,
    hotspots: buildSceneHotspotIds(scene.id),
  }));
}

export function getSceneNodeById(sceneId) {
  const found = VALLEY_SCENES.find((s) => s.id === sceneId);
  if (!found) return null;
  return {
    ...found,
    hotspots: buildSceneHotspotIds(found.id),
  };
}

export function listConnectedSceneIds(sceneId) {
  const node = VALLEY_SCENES.find((s) => s.id === sceneId);
  return node ? node.exits.slice() : [];
}

function buildSceneHotspotIds(sceneId) {
  const suffixes = [
    'rainline_wall',
    'eaves_gutter',
    'chalk_board',
    'carved_slab',
    'tea_crate',
    'lantern_hook',
    'drain_grate',
    'witness_post',
    'gate_latch',
  ];
  return suffixes.map((suffix) => `${sceneId}__${suffix}`);
}

const VALLEY_SCENES = [
  { id: 'courtyard', title: 'Terraced Tea-Mill Courtyard', act: 1, exits: ['bridge', 'veranda', 'office'] },
  { id: 'bridge', title: 'Jade-Mist Waterwheel Bridge', act: 2, exits: ['courtyard', 'loft', 'aqueduct'] },
  { id: 'loft', title: 'Golden Hearth Tea-Sorting Loft', act: 3, exits: ['bridge', 'wharf', 'roastery'] },
  { id: 'wharf', title: 'Dawn River Wharf', act: 4, exits: ['loft', 'ferry', 'guildhall'] },
  { id: 'veranda', title: 'Drying Veranda', act: 1, exits: ['courtyard', 'terrace'] },
  { id: 'kiln', title: 'Kiln Cellar', act: 1, exits: ['courtyard', 'cistern'] },
  { id: 'aqueduct', title: 'Bamboo Aqueduct', act: 2, exits: ['bridge', 'canal'] },
  { id: 'granary', title: 'Stone Granary', act: 2, exits: ['bridge', 'office'] },
  { id: 'ferry', title: 'Ferry Landing', act: 2, exits: ['wharf', 'alley'] },
  { id: 'office', title: 'Broker Office', act: 1, exits: ['courtyard', 'granary'] },
  { id: 'alley', title: 'Lantern Alley', act: 3, exits: ['ferry', 'shrine'] },
  { id: 'terrace', title: 'Tea Terrace', act: 2, exits: ['veranda', 'watchtower'] },
  { id: 'shrine', title: 'Shrine Steps', act: 3, exits: ['alley', 'cistern'] },
  { id: 'cistern', title: 'Cistern Vault', act: 3, exits: ['kiln', 'shrine'] },
  { id: 'roastery', title: 'Roastery Hearth', act: 3, exits: ['loft', 'guildhall'] },
  { id: 'watchtower', title: 'Watch Tower', act: 3, exits: ['terrace', 'canal'] },
  { id: 'canal', title: 'Canal Lock', act: 4, exits: ['aqueduct', 'watchtower', 'spillway'] },
  { id: 'guildhall', title: 'Guild Hall', act: 4, exits: ['wharf', 'roastery', 'teahouse'] },
  { id: 'sluicehouse', title: 'Sluice Keeper House', act: 2, exits: ['bridge', 'spillway'] },
  { id: 'bargeyard', title: 'River Barge Yard', act: 4, exits: ['ferry', 'wharf'] },
  { id: 'teahouse', title: 'Eaves Tea House', act: 1, exits: ['veranda', 'guildhall'] },
  { id: 'spillway', title: 'Upper Stone Spillway', act: 4, exits: ['canal', 'sluicehouse'] },
];
