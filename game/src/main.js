import { stepRainlineWashAndExposure } from './core/rainline-wash-engine.js';
import { paintWatercolorWashLayer } from './visual/watercolor-brush-engine.js';
import { triggerBambooChuteCascade } from './core/bamboo-chute-cascade.js';
import { recordWitnessDeedMemory, summarizeVillageMemoryRows, formatActorDeedCountPill } from './core/npc-witness-memory.js';
import { resolveStoryDeductionStep, collectNextStoryHint } from './core/story-deduction-solver.js';
import { computeRereadNoticeDelta, formatRereadTopCounter } from './core/reread-world-delta.js';
import { renderUnifiedMemoryDock, hitTestUnifiedDockRegion } from './hud/dock-memory-satchel-ui.js';
import { enqueueWalkAndArrivalAction, advanceWalkAndRipples } from './input/walk-action-queue.js';
import { advanceMonsoonBellClock, formatMonsoonTopStrip, getRainlineScopeFooter } from './stages/monsoon-flood-clock.js';
import { triggerMonsoonFoleyCue, initMonsoonAudioGraph, toggleMonsoonAudioMute } from './audio/monsoon-foley-synth.js';
import { persistOrRestoreLedger } from './save/ledger-persistence-store.js';
import { buildMemoryAwareDialogue, selectDialogueReplyOption } from './dialogue/branching-memory-dialogue.js';
import { applySatchelItemToHotspot, selectSatchelSlotIndex, cycleActiveSatchelSlot, readSatchelItemInspection } from './inventory/satchel-use-bridge.js';
import { resolveHoveredVerbCursor, hitTestSceneHotspot } from './input/verb-cursor-resolver.js';
import { evaluateWharfVerdictEnding } from './stages/verdict-ending-resolver.js';
import { drawStorybookCharacterRig } from './visual/painterly-character-rig.js';
import { paintCustomVerbCursor } from './art/art-verb-cursors.js';
import { paintStorybookVillagerPortrait } from './art/art-villager-portraits.js';
import { renderTopFramingRibbon } from './ui/ui-top-ribbon.js';
import { renderFloatingHotspotPills } from './ui/ui-hotspot-pills.js';
import { renderBranchingChoiceCards, hitTestChoiceCards } from './ui/ui-dialogue-choices.js';
import { renderSceneWitnessTags, renderStorybookSpeechBubble } from './ui/ui-witness-ledger.js';
import { renderStoryJournalModal } from './ui/ui-story-journal.js';
import { renderHintGuideCallout } from './ui/ui-hint-guide.js';
import { paintRichSatchelItemIcon } from './art/art-satchel-icons.js';
import { getWorldSceneGraph } from './world/world-scene-graph.js';
import { createShotState, switchSceneState, renderActiveSceneWorld, resolveSceneInteraction, getSceneWitnessPositions, getLoadedContentStats } from './shots.js';

export function bootRainline() {
  const canvas = document.getElementById('rainline-canvas'); if (!canvas) return;
  const ctx = canvas.getContext('2d'), params = new URLSearchParams(window.location.search);
  const shotParam = params.get('shot'), seedParam = Number(params.get('seed') || 1);
  let state = createShotState(shotParam || 'hero', seedParam), frozenCapture = Boolean(shotParam), elapsed = 1.6, lastTs = 0;
  const audio = initMonsoonAudioGraph(window); if (!shotParam) persistOrRestoreLedger('restore', state);
  const toCanvasPoint = (ev) => { const r = canvas.getBoundingClientRect(); return { x: ((ev.clientX - r.left) / r.width) * 1024, y: ((ev.clientY - r.top) / r.height) * 640 }; };

  const renderFrame = (t) => {
    ctx.clearRect(0, 0, 1024, 640);
    if (state.backdropWashOverride) paintWatercolorWashLayer(ctx, { x: 0, y: 32, w: 1024, h: 484 });
    renderActiveSceneWorld(ctx, state, t);
    renderFloatingHotspotPills(ctx, state.hotspots, state.hoveredHotspotId, t);
    renderSceneWitnessTags(ctx, state, getSceneWitnessPositions(state.sceneId));
    renderStorybookSpeechBubble(ctx, state, paintStorybookVillagerPortrait);
    if (state.sceneId === 'loft') renderBranchingChoiceCards(ctx, buildMemoryAwareDialogue(state, 'matsu').choices, state.choiceRects, state.choiceHoverIndex, state.selectedChoiceIndex);
    renderTopFramingRibbon(ctx, formatMonsoonTopStrip(state, formatRereadTopCounter(state)), state.storyAnswerRibbon);
    renderUnifiedMemoryDock(ctx, state, { paintPortrait: paintStorybookVillagerPortrait, paintSatchelIcon: paintRichSatchelItemIcon, memoryRows: summarizeVillageMemoryRows(state, 3), deedBadgeText: formatActorDeedCountPill(state, state.dialogue?.portrait || 'rin'), scopeFooter: getRainlineScopeFooter() });
    renderHintGuideCallout(ctx, state); renderStoryJournalModal(ctx, state, getLoadedContentStats());
    paintCustomVerbCursor(ctx, resolveHoveredVerbCursor(state, state.cursor.x, state.cursor.y, state.sceneId === 'loft' ? state.choiceRects : []), t);
  };

  const runHotspot = (spot, mode) => {
    applySatchelItemToHotspot(state, spot.id, mode, {
      onTriggerChute: (st) => {
        const res = triggerBambooChuteCascade(st);
        recordWitnessDeedMemory(st, 'rin', 'SAW', 'washed_kazu_crates', 'you turn the bamboo spout', 2);
        recordWitnessDeedMemory(st, 'kazu', 'SAW', 'diverted_storm_spout', 'his crates wash clean', -2);
        resolveStoryDeductionStep(st, 'p01_b2_chute_pivot', 'brass_pin', CHUTE_STEPS);
        advanceMonsoonBellClock(st, 1, 'chute_cascade'); triggerMonsoonFoleyCue(audio, 'chalk_wash', 0.8);
        return res;
      },
      onCustomInteraction: (st, target, equipped) => {
        const res = resolveSceneInteraction(st, target, equipped);
        if (res.mode === 'verdict') evaluateWharfVerdictEnding(st, res.actionId);
        triggerMonsoonFoleyCue(audio, 'story_chime', 0.7); return res;
      },
    });
    computeRereadNoticeDelta(state, state.sceneId, []); persistOrRestoreLedger('save', state);
  };

  canvas.addEventListener('mousemove', (ev) => {
    const p = toCanvasPoint(ev); state.cursor = p;
    state.hoveredHotspotId = hitTestSceneHotspot(state, p.x, p.y)?.id || null;
    if (state.sceneId === 'loft') state.choiceHoverIndex = hitTestChoiceCards(state.choiceRects, p.x, p.y);
    if (frozenCapture) renderFrame(elapsed);
  });

  canvas.addEventListener('contextmenu', (ev) => {
    ev.preventDefault(); frozenCapture = false;
    const p = toCanvasPoint(ev), dock = hitTestUnifiedDockRegion(p.x, p.y);
    if (dock?.type === 'satchel') return readSatchelItemInspection(state, dock.index);
    const spot = hitTestSceneHotspot(state, p.x, p.y); if (spot) runHotspot(spot, 'right');
  });

  canvas.addEventListener('click', (ev) => {
    frozenCapture = false; const p = toCanvasPoint(ev);
    if (state.journalOpen) { state.journalOpen = false; return; }
    const dock = hitTestUnifiedDockRegion(p.x, p.y);
    if (dock) {
      if (dock.type === 'satchel') selectSatchelSlotIndex(state, dock.index);
      else if (dock.type === 'journal') state.journalOpen = !state.journalOpen;
      return;
    }
    if (state.sceneId === 'loft') {
      const idx = hitTestChoiceCards(state.choiceRects, p.x, p.y);
      if (idx >= 0) { selectDialogueReplyOption(state, idx, buildMemoryAwareDialogue(state, 'matsu').choices); return triggerMonsoonFoleyCue(audio, 'story_chime', 0.75); }
    }
    const spot = hitTestSceneHotspot(state, p.x, p.y);
    if (spot) enqueueWalkAndArrivalAction(state, spot.x, Math.max(365, Math.min(475, spot.y + 80)), () => runHotspot(spot, 'left'));
    else if (p.y >= 32 && p.y <= 516) enqueueWalkAndArrivalAction(state, p.x, p.y, null);
  });

  window.addEventListener('keydown', (ev) => {
    frozenCapture = false; const k = ev.key.toLowerCase();
    if (k === 'j') state.journalOpen = !state.journalOpen;
    else if (k === 'h') { state.hintVisible = !state.hintVisible; collectNextStoryHint(state); }
    else if (k === 'm') toggleMonsoonAudioMute(audio);
    else if (k === 'tab') { ev.preventDefault(); cycleActiveSatchelSlot(state, 1); }
    else if (k === 'r') state = createShotState(shotParam || 'hero', seedParam);
    else if (k === ' ') { ev.preventDefault(); const ids = getWorldSceneGraph().map((n) => n.id); state = switchSceneState(ids[(ids.indexOf(state.sceneId) + 1) % ids.length], seedParam); }
    else if (['1', '2', '3', '4'].includes(k)) state = createShotState(['hero', 'mechanism', 'memory', 'reckoning'][Number(k) - 1], seedParam);
  });

  const tick = (ts) => {
    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016; lastTs = ts;
    if (!frozenCapture) {
      elapsed += dt; stepRainlineWashAndExposure(state, dt); advanceWalkAndRipples(state, dt);
      if (state.rigPreviewOnly) drawStorybookCharacterRig(ctx, 'sora', state.sora.x, state.sora.y, {});
      renderFrame(elapsed);
    }
    window.requestAnimationFrame(tick);
  };
  renderFrame(elapsed); window.requestAnimationFrame(tick);
}

bootRainline();
const CHUTE_STEPS = [{ id: 'p01_b2_chute_pivot', answerLabel: 'Bamboo spout diversion', sourceStory: "from mill-hand's eaves proverb", requiredTokens: ['brass_pin'] }];