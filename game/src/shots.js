export function createShotState(shotName = 'hero', seed = 1) {
  const key = SHOT_SCENE_MAP[shotName] || 'courtyard';
  return switchSceneState(key, seed, shotName);
}

export function switchSceneState(sceneId, seed = 1, shotAlias = '') {
  const safeSceneId = SCENE_REGISTRY[sceneId] ? sceneId : 'courtyard';
  const s = buildBaseSceneState(safeSceneId, seed);
  if (safeSceneId === 'courtyard') applyCourtyardPreset(s);
  else if (safeSceneId === 'bridge') applyBridgePreset(s);
  else if (safeSceneId === 'loft') applyLoftPreset(s);
  else if (safeSceneId === 'wharf') applyWharfPreset(s);
  else applyValleyScenePreset(s, safeSceneId);
  s.shotAlias = shotAlias || safeSceneId;
  return s;
}

export function renderActiveSceneWorld(ctx, state, t = 0) {
  const entry = SCENE_REGISTRY[state.sceneId] || SCENE_REGISTRY.courtyard;
  entry.render(ctx, state, t);
}

export function resolveSceneInteraction(state, spot, equippedItem) {
  const entry = SCENE_REGISTRY[state.sceneId] || SCENE_REGISTRY.courtyard;
  return entry.interact(state, spot, equippedItem);
}

export function getSceneWitnessPositions(sceneId) {
  if (sceneId === 'bridge') return [{ actorId: 'kazu', x: 846, y: 132 }];
  return [];
}

export function getLoadedContentStats() {
  const graph = getWorldSceneGraph();
  const catalog = getWorldItemCatalog();
  const archive = getWorldRereadArchive();
  const endings = listAllEndingRequirements();
  const totalHotspots = Object.values(SCENE_REGISTRY).reduce((sum, e) => sum + e.hotspots().length, 0);
  return {
    sceneCount: graph.length,
    hotspotCount: totalHotspots,
    itemCount: Object.keys(catalog).length,
    deedCount: countRegisteredDeeds(),
    rereadLineCount: archive.length,
    endingCount: endings.length,
    clues: [
      'Cedar roof overhang splits warm dry ledger boards from rain-washed carved emerald stone.',
      'Two bold rewritten harbor contracts stand unobstructed at Dawn River Wharf.',
    ],
  };
}

function buildBaseSceneState(sceneId, seed) {
  const palette = getScenePaletteTokens(sceneId);
  const node = getSceneNodeById(sceneId);
  const allSpots = (SCENE_REGISTRY[sceneId] || SCENE_REGISTRY.courtyard).hotspots();
  return {
    sceneId,
    sceneTitle: node ? node.title : 'Terraced Tea-Mill Courtyard',
    palette,
    seed: Number(seed) || 1,
    floodBell: 5,
    bellsLit: 3,
    rememberedDeedCount: 18,
    rereadLines: 16,
    journalOpen: false,
    hintVisible: false,
    hintCursor: 0,
    choiceHoverIndex: -1,
    selectedChoiceIndex: -1,
    choiceRects: [
      { x: 68, y: 352, w: 888, h: 72 },
      { x: 68, y: 434, w: 888, h: 72 },
    ],
    speechBubble: { visible: false, x: 16, y: 40, w: 506, h: 152, tailX: 136, tailY: 234 },
    hoveredHotspotId: null,
    storyAnswerRibbon: '',
    solvedPuzzles: [],
    readLineIds: [],
    ripples: [],
    witnessLog: buildDefaultWitnessLog(),
    deeds: [
      { id: 'checked_sluice_gate', actorId: 'rin', channel: 'SAW', summary: 'Measured morning weir gauge', sentiment: 1, bell: 5 },
      { id: 'logged_tea_crates', actorId: 'rin', channel: 'SAW', summary: 'Logged wet crates beneath awning', sentiment: 1, bell: 5 },
      { id: 'washed_kazu_crates', actorId: 'rin', channel: 'SAW', summary: "Washed Kazu's crates before the 3rd bell", sentiment: 2, bell: 4 },
    ],
    cascade: { chuteTilted: false, pinSnapped: false, chalkWashed: false, washProgress: 0.84, kazuRetreated: false, vaultUnlocked: false, reverseAttempts: 0 },
    wharfState: { proofPresented: false, weirSealed: false, resolvedEnding: null },
    sora: { x: 338, y: 462, targetX: 338, targetY: 462, facing: 1, walkPhase: 0.35, isWalking: false, pendingAction: null },
    cursor: { x: 554, y: 168 },
    satchel: getActSatchelLoadout(sceneId),
    selectedSlot: 0,
    allSceneHotspots: allSpots,
    hotspots: allSpots.filter((h) => h.primary),
    dialogue: { speaker: 'Clerk Rin', portrait: 'rin', text: '' },
  };
}

function buildDefaultWitnessLog() {
  return {
    rin: { actorId: 'rin', saw: ['you turn the bamboo spout'], heard: [], sentiment: 2, lastChannel: 'SAW', lastNote: 'you turn the bamboo spout' },
    kazu: { actorId: 'kazu', saw: ['his crates wash clean'], heard: [], sentiment: -2, lastChannel: 'SAW', lastNote: 'his crates wash clean', tagNote: 'diverted spout' },
    matsu: { actorId: 'matsu', saw: [], heard: ['you kept the dry seal'], sentiment: 1, lastChannel: 'HEARD', lastNote: 'you kept the dry seal' },
  };
}

function applyCourtyardPreset(s) {
  s.sora = { x: 338, y: 462, targetX: 338, targetY: 462, facing: 1, walkPhase: 0.35, isWalking: false, pendingAction: null };
  s.ripples = [{ x: 586, y: 446, age: 0.34, maxAge: 1.2, strength: 1.0 }];
  s.cursor = { x: 538, y: 154 };
  s.hoveredHotspotId = 'use_chute';
  s.bellsLit = 3;
  s.rereadLines = 16;
  s.speechBubble = { visible: true, x: 16, y: 40, w: 438, h: 152, tailX: 136, tailY: 234 };
  s.dialogue = { speaker: 'Clerk Rin', portrait: 'rin', text: '"Sora, you turned the spout. Kazu\'s chalk debt washed off. See the carved mill share."' };
}

function applyBridgePreset(s) {
  s.cascade = { chuteTilted: true, pinSnapped: true, chalkWashed: true, washProgress: 1.0, kazuRetreated: true, vaultUnlocked: true, reverseAttempts: 0 };
  s.floodBell = 4;
  s.bellsLit = 3;
  s.rereadLines = 14;
  s.storyAnswerRibbon = "Solved: Carved guild share · from mill-hand's eaves proverb";
  s.sora = { x: 346, y: 446, targetX: 346, targetY: 446, facing: 1, walkPhase: 0.2, isWalking: false, pendingAction: null };
  s.cursor = { x: 676, y: 288 };
  s.hoveredHotspotId = 'inspect_emerald_stone';
  s.speechBubble = { visible: false };
  s.dialogue = { speaker: 'Broker Kazu', portrait: 'kazu', text: '"You diverted the spout! Even the bridge abutment stone is glowing with mill shares now."' };
}

function applyLoftPreset(s) {
  s.cascade.chalkWashed = true;
  s.cascade.washProgress = 1.0;
  s.floodBell = 3;
  s.bellsLit = 2;
  s.rereadLines = 16;
  s.selectedSlot = 2;
  s.sora = { x: 266, y: 346, targetX: 266, targetY: 346, facing: 1, walkPhase: 0.1, isWalking: false, pendingAction: null };
  s.choiceHoverIndex = 1;
  s.selectedChoiceIndex = 1;
  s.cursor = { x: 896, y: 468 };
  s.hotspots = [];
  s.speechBubble = { visible: true, x: 356, y: 40, w: 596, h: 112, tailX: 746, tailY: 186 };
  s.dialogue = { speaker: 'Elder Matsu', portrait: 'matsu', text: '"Speak plainly, Inspector—did the storm ruin Kazu’s wares, or reveal his true carved share?"' };
}

function applyWharfPreset(s) {
  s.cascade.chalkWashed = true;
  s.cascade.washProgress = 1.0;
  s.floodBell = 1;
  s.bellsLit = 1;
  s.rereadLines = 6;
  s.deeds.push({ id: 'earned_guild_seal', actorId: 'matsu', channel: 'HEARD', summary: 'Earned Guild Seal from Elder Matsu', sentiment: 2, bell: 2 });
  s.sora = { x: 176, y: 484, targetX: 176, targetY: 484, facing: 1, walkPhase: 0.25, isWalking: false, pendingAction: null };
  s.cursor = { x: 702, y: 76 };
  s.hoveredHotspotId = 'present_proof';
  s.speechBubble = { visible: false };
  s.dialogue = { speaker: 'Clerk Rin', portrait: 'rin', text: 'Six rewritten contracts stand clear on the Guild Wharf Board. Present proof and seal the weir.' };
}

function applyValleyScenePreset(s, sceneId) {
  const deeds = getWorldDeedRegistry();
  const sample = deeds.find((d) => d.id === 'checked_sluice_gate');
  s.sora = { x: 312, y: 422, targetX: 312, targetY: 422, facing: 1, walkPhase: 0.2, isWalking: false, pendingAction: null };
  s.cursor = { x: 488, y: 244 };
  s.dialogue = { speaker: 'Inspector Sora', portrait: 'rin', text: `${s.sceneTitle}: ${sample ? sample.summary : 'Investigate rainline clues.'}` };
  s.hoveredHotspotId = s.hotspots[0] ? s.hotspots[0].id : null;
  if (sceneId === 'guildhall') s.floodBell = 2;
}

const SHOT_SCENE_MAP = { hero: 'courtyard', mechanism: 'bridge', memory: 'loft', reckoning: 'wharf' };

const SCENE_REGISTRY = {
  courtyard: { render: renderScene01Courtyard, hotspots: getScene01Hotspots, interact: handleScene01Interaction },
  bridge: { render: renderScene02SluiceBridge, hotspots: getScene02Hotspots, interact: handleScene02Interaction },
  loft: { render: renderScene03SortingLoft, hotspots: getScene03Hotspots, interact: handleScene03Interaction },
  wharf: { render: renderScene04DawnWharf, hotspots: getScene04Hotspots, interact: handleScene04Interaction },
  veranda: { render: renderScene05DryingVeranda, hotspots: getScene05Hotspots, interact: handleScene05Interaction },
  kiln: { render: renderScene06KilnCellar, hotspots: getScene06Hotspots, interact: handleScene06Interaction },
  aqueduct: { render: renderScene07BambooAqueduct, hotspots: getScene07Hotspots, interact: handleScene07Interaction },
  granary: { render: renderScene08StoneGranary, hotspots: getScene08Hotspots, interact: handleScene08Interaction },
  ferry: { render: renderScene09FerryLanding, hotspots: getScene09Hotspots, interact: handleScene09Interaction },
  office: { render: renderScene10BrokerOffice, hotspots: getScene10Hotspots, interact: handleScene10Interaction },
  alley: { render: renderScene11LanternAlley, hotspots: getScene11Hotspots, interact: handleScene11Interaction },
  terrace: { render: renderScene12TeaTerrace, hotspots: getScene12Hotspots, interact: handleScene12Interaction },
  shrine: { render: renderScene13ShrineSteps, hotspots: getScene13Hotspots, interact: handleScene13Interaction },
  cistern: { render: renderScene14CisternVault, hotspots: getScene14Hotspots, interact: handleScene14Interaction },
  roastery: { render: renderScene15RoasteryHearth, hotspots: getScene15Hotspots, interact: handleScene15Interaction },
  watchtower: { render: renderScene16WatchTower, hotspots: getScene16Hotspots, interact: handleScene16Interaction },
  canal: { render: renderScene17CanalLock, hotspots: getScene17Hotspots, interact: handleScene17Interaction },
  guildhall: { render: renderScene18GuildHall, hotspots: getScene18Hotspots, interact: handleScene18Interaction },
  sluicehouse: { render: renderScene02SluiceBridge, hotspots: getScene02Hotspots, interact: handleScene02Interaction },
  bargeyard: { render: renderScene09FerryLanding, hotspots: getScene09Hotspots, interact: handleScene09Interaction },
  teahouse: { render: renderScene05DryingVeranda, hotspots: getScene05Hotspots, interact: handleScene05Interaction },
  spillway: { render: renderScene17CanalLock, hotspots: getScene17Hotspots, interact: handleScene17Interaction },
};

import { getWorldSceneGraph, getSceneNodeById } from './world/world-scene-graph.js';
import { getWorldItemCatalog, getActSatchelLoadout } from './world/world-item-catalog.js';
import { getWorldDeedRegistry, countRegisteredDeeds } from './world/world-deed-registry.js';
import { getWorldRereadArchive } from './world/world-reread-archive.js';
import { getScenePaletteTokens } from './world/world-palette-tokens.js';
import { listAllEndingRequirements } from './world/world-ending-scripts.js';
import { renderScene01Courtyard, getScene01Hotspots, handleScene01Interaction } from './scenes/scene-01-courtyard.js';
import { renderScene02SluiceBridge, getScene02Hotspots, handleScene02Interaction } from './scenes/scene-02-sluice-bridge.js';
import { renderScene03SortingLoft, getScene03Hotspots, handleScene03Interaction } from './scenes/scene-03-sorting-loft.js';
import { renderScene04DawnWharf, getScene04Hotspots, handleScene04Interaction } from './scenes/scene-04-dawn-wharf.js';
import { renderScene05DryingVeranda, getScene05Hotspots, handleScene05Interaction } from './scenes/scene-05-drying-veranda.js';
import { renderScene06KilnCellar, getScene06Hotspots, handleScene06Interaction } from './scenes/scene-06-kiln-cellar.js';
import { renderScene07BambooAqueduct, getScene07Hotspots, handleScene07Interaction } from './scenes/scene-07-bamboo-aqueduct.js';
import { renderScene08StoneGranary, getScene08Hotspots, handleScene08Interaction } from './scenes/scene-08-stone-granary.js';
import { renderScene09FerryLanding, getScene09Hotspots, handleScene09Interaction } from './scenes/scene-09-ferry-landing.js';
import { renderScene10BrokerOffice, getScene10Hotspots, handleScene10Interaction } from './scenes/scene-10-broker-office.js';
import { renderScene11LanternAlley, getScene11Hotspots, handleScene11Interaction } from './scenes/scene-11-lantern-alley.js';
import { renderScene12TeaTerrace, getScene12Hotspots, handleScene12Interaction } from './scenes/scene-12-tea-terrace.js';
import { renderScene13ShrineSteps, getScene13Hotspots, handleScene13Interaction } from './scenes/scene-13-shrine-steps.js';
import { renderScene14CisternVault, getScene14Hotspots, handleScene14Interaction } from './scenes/scene-14-cistern-vault.js';
import { renderScene15RoasteryHearth, getScene15Hotspots, handleScene15Interaction } from './scenes/scene-15-roastery-hearth.js';
import { renderScene16WatchTower, getScene16Hotspots, handleScene16Interaction } from './scenes/scene-16-watch-tower.js';
import { renderScene17CanalLock, getScene17Hotspots, handleScene17Interaction } from './scenes/scene-17-canal-lock.js';
import { renderScene18GuildHall, getScene18Hotspots, handleScene18Interaction } from './scenes/scene-18-guild-hall.js';
