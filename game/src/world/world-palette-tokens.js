export function getScenePaletteTokens(sceneId) {
  return SCENE_PALETTES[sceneId] || SCENE_PALETTES.courtyard;
}

export function getSharedInkAndBrassTokens() {
  return { ...SHARED_TOKENS };
}

const SHARED_TOKENS = {
  sepiaInk: '#211711',
  charcoalInk: '#13161c',
  brassGold: '#e7be5e',
  emeraldCarve: '#52f0c0',
  ochreCape: '#eb9f28',
  indigoHakama: '#1c2742',
  rainSilver: '#9ed6e8',
};

const SCENE_PALETTES = {
  courtyard: {
    skyStops: ['#2a1c13', '#243746', '#4a6779'],
    farRidge: '#213340',
    midRidge: '#2c4654',
    teaRow: '#295146',
    mistTint: 'rgba(198, 228, 238, 0.24)',
    floorStops: ['#543721', '#38434d', '#243747'],
  },
  bridge: {
    skyStops: ['#143437', '#2b6963', '#7ab5a9'],
    farRidge: '#1c4445',
    midRidge: '#265b59',
    teaRow: '#336b58',
    mistTint: 'rgba(196, 242, 236, 0.28)',
    floorStops: ['#3d4c4a', '#2b3939', '#1e2c2e'],
  },
  loft: {
    skyStops: ['#23130b', '#5a3318', '#331c0e'],
    farRidge: '#2c190d',
    midRidge: '#3f2413',
    teaRow: '#4c2c16',
    mistTint: 'rgba(255, 198, 108, 0.16)',
    floorStops: ['#472a15', '#341f10', '#23140a'],
  },
  wharf: {
    skyStops: ['#24374a', '#706a6f', '#e9aa5c'],
    farRidge: '#364454',
    midRidge: '#4f5560',
    teaRow: '#405356',
    mistTint: 'rgba(255, 224, 166, 0.24)',
    floorStops: ['#5b412a', '#433020', '#2b1e14'],
  },
};
