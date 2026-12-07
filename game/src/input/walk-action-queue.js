export function enqueueWalkAndArrivalAction(state, targetX, targetY, arrivalAction = null, bounds = null) {
  const clamped = clampWalkCoordinate(state.sceneId, targetX, targetY, bounds);
  state.sora.targetX = clamped.x;
  state.sora.targetY = clamped.y;
  state.sora.facing = clamped.x >= state.sora.x ? 1 : -1;
  state.sora.pendingAction = typeof arrivalAction === 'function' ? arrivalAction : null;
  state.sora.isWalking = Math.hypot(clamped.x - state.sora.x, clamped.y - state.sora.y) > 4;
  emitRainPuddleRipple(state, clamped.x, clamped.y + 3, 1.0);
  return clamped;
}

export function advanceWalkAndRipples(state, dt) {
  const sora = state.sora;
  const deltaTime = Math.max(0, Math.min(0.1, dt || 0));
  const dx = sora.targetX - sora.x;
  const dy = sora.targetY - sora.y;
  const dist = Math.hypot(dx, dy);

  if (dist > 4) {
    const step = Math.min(dist, SORA_WALK_SPEED * deltaTime);
    sora.x += (dx / dist) * step;
    sora.y += (dy / dist) * step;
    sora.walkPhase = (sora.walkPhase || 0) + deltaTime * 9.8;
    sora.isWalking = true;
    sora.footstepAccum = (sora.footstepAccum || 0) + step;
    if (sora.footstepAccum >= 46) {
      sora.footstepAccum = 0;
      emitRainPuddleRipple(state, sora.x, sora.y + 4, 0.72);
    }
  } else {
    sora.x = sora.targetX;
    sora.y = sora.targetY;
    sora.isWalking = false;
    if (typeof sora.pendingAction === 'function') {
      const callback = sora.pendingAction;
      sora.pendingAction = null;
      callback();
    }
  }

  const ripples = Array.isArray(state.ripples) ? state.ripples : [];
  for (let i = ripples.length - 1; i >= 0; i -= 1) {
    ripples[i].age += deltaTime;
    if (ripples[i].age >= ripples[i].maxAge) {
      ripples.splice(i, 1);
    }
  }

  return {
    x: sora.x,
    y: sora.y,
    isWalking: sora.isWalking,
    activeRipples: ripples.length,
  };
}

export function emitRainPuddleRipple(state, x, y, strength = 1.0) {
  if (!Array.isArray(state.ripples)) {
    state.ripples = [];
  }
  state.ripples.push({
    x,
    y,
    age: 0.12,
    maxAge: 1.2,
    strength: Math.max(0.4, Math.min(1.5, strength)),
  });
  if (state.ripples.length > 10) {
    state.ripples.shift();
  }
  return state.ripples.length;
}

export function clampWalkCoordinate(sceneId, x, y, customBounds = null) {
  const b = customBounds || DEFAULT_SCENE_WALK_BOUNDS[sceneId] || DEFAULT_SCENE_WALK_BOUNDS.courtyard;
  return {
    x: Math.max(b.minX, Math.min(b.maxX, x)),
    y: Math.max(b.minY, Math.min(b.maxY, y)),
  };
}

const SORA_WALK_SPEED = 248;

const DEFAULT_SCENE_WALK_BOUNDS = {
  courtyard: { minX: 112, maxX: 906, minY: 368, maxY: 478 },
  bridge: { minX: 118, maxX: 892, minY: 342, maxY: 452 },
  loft: { minX: 170, maxX: 850, minY: 304, maxY: 356 },
  wharf: { minX: 112, maxX: 916, minY: 368, maxY: 482 },
};
