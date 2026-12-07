export function resolveHoveredVerbCursor(state, pointerX, pointerY, choices = []) {
  const spot = hitTestSceneHotspot(state, pointerX, pointerY);
  let choiceIndex = -1;

  if (Array.isArray(choices) && choices.length > 0) {
    for (let i = 0; i < choices.length; i += 1) {
      const r = choices[i];
      if (
        r &&
        pointerX >= r.x &&
        pointerX <= r.x + r.w &&
        pointerY >= r.y &&
        pointerY <= r.y + r.h
      ) {
        choiceIndex = i;
        break;
      }
    }
  }

  const equipped = state.satchel?.[state.selectedSlot] || null;
  const verbKind = classifyCursorVerbKind(spot, choiceIndex, equipped);

  return {
    pointerX,
    pointerY,
    hoveredHotspot: spot,
    hoveredHotspotId: spot ? spot.id : null,
    choiceIndex,
    verbKind,
    equippedItem: equipped,
    badgeColor: equipped ? equipped.badgeColor : '#7ee5c6',
  };
}

export function hitTestSceneHotspot(state, x, y) {
  const hotspots = Array.isArray(state.hotspots) ? state.hotspots : [];
  for (const spot of hotspots) {
    const hw = (spot.boxW || 80) * 0.5 + 10;
    const hh = (spot.boxH || 62) * 0.5 + 10;
    if (x >= spot.x - hw && x <= spot.x + hw && y >= spot.y - hh && y <= spot.y + hh) {
      return spot;
    }
    if (spot._pillRect) {
      const p = spot._pillRect;
      if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
        return spot;
      }
    }
  }
  return null;
}

export function computeNonOverlappingPillLayout(hotspots = [], measureFn = null) {
  const placed = [];
  const layouts = [];

  for (const spot of hotspots) {
    const label = String(spot.pill || spot.title || 'INSPECT');
    const textW = typeof measureFn === 'function' ? measureFn(label) : label.length * 10;
    const pillW = Math.min(344, Math.max(128, Math.ceil(textW) + 28));
    const pillH = 32;

    let px = (spot.pillX ?? spot.x) - pillW * 0.5;
    let py = spot.pillY ?? spot.y - (spot.boxH || 60) * 0.5 - 42;
    px = Math.max(14, Math.min(1010 - pillW, px));
    py = Math.max(42, Math.min(462, py));

    for (let guard = 0; guard < 6; guard += 1) {
      const overlap = placed.find(
        (box) =>
          px < box.x + box.w + 10 &&
          px + pillW + 10 > box.x &&
          py < box.y + box.h + 8 &&
          py + pillH + 8 > box.y
      );
      if (!overlap) break;
      py = overlap.y - pillH - 10;
      if (py < 42) {
        py = overlap.y + overlap.h + 10;
      }
    }

    const rect = { x: px, y: py, w: pillW, h: pillH, label, hotspotId: spot.id };
    spot._pillRect = rect;
    placed.push(rect);
    layouts.push(rect);
  }

  return layouts;
}

export function classifyCursorVerbKind(spot, choiceIndex, equippedItem) {
  if (choiceIndex >= 0) return 'REPLY';
  if (spot) {
    if (spot.verb === 'LOOK') return 'LOOK';
    if (spot.verb === 'TALK') return 'TALK';
    if (spot.verb === 'VERDICT') return 'VERDICT';
    if (equippedItem) return 'USE_ITEM';
    return 'USE';
  }
  return equippedItem ? 'WALK_EQUIPPED' : 'WALK';
}
