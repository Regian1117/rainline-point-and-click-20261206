export function stepRainlineWashAndExposure(state, dt, config = {}) {
  const cascade = state.cascade || {};
  const rainRate = Number.isFinite(config.rainRate) ? config.rainRate : 0.42;
  const slope = Number.isFinite(config.eavesSlope) ? config.eavesSlope : 0.56;
  const pivotX = Number.isFinite(config.pivotX) ? config.pivotX : DEFAULT_EAVES_PIVOT_X;

  if (!cascade.washProgress) cascade.washProgress = 0.25;
  const targetWash = cascade.chalkWashed ? 1.0 : cascade.chuteTilted ? 0.88 : 0.34;
  const step = Math.min(1, Math.max(0, dt) * rainRate);

  if (cascade.washProgress < targetWash) {
    cascade.washProgress = Math.min(targetWash, cascade.washProgress + step);
  } else if (cascade.washProgress > targetWash && !cascade.pinSnapped) {
    cascade.washProgress = Math.max(targetWash, cascade.washProgress - step * 0.5);
  }

  const wallX = Number.isFinite(config.wallX) ? config.wallX : 280;
  const wallY = Number.isFinite(config.wallY) ? config.wallY : 258;
  const split = sampleRainlineZone(wallX, wallY, slope, pivotX);
  const exposure = computeStoneContractExposure(
    split.wetness,
    cascade.washProgress,
    Boolean(cascade.chalkWashed)
  );

  cascade.stoneExposure = exposure;
  state.rainClock = (state.rainClock || 0) + Math.max(0, dt);
  return {
    washProgress: cascade.washProgress,
    stoneExposure: exposure,
    boundaryX: split.boundaryX,
    rainZoneActive: split.zone === 'rain',
  };
}

export function computeEavesBoundaryAtY(y, eavesSlope = 0.56, pivotX = DEFAULT_EAVES_PIVOT_X) {
  const clampedY = Math.max(DEFAULT_VIEW_TOP, Math.min(DEFAULT_VIEW_BOTTOM, y));
  return pivotX + (clampedY - DEFAULT_VIEW_TOP) * eavesSlope;
}

export function sampleRainlineZone(x, y, eavesSlope = 0.56, pivotX = DEFAULT_EAVES_PIVOT_X) {
  const boundaryX = computeEavesBoundaryAtY(y, eavesSlope, pivotX);
  const delta = x - boundaryX;
  const transitionWidth = 64;
  const blend = Math.max(0, Math.min(1, (delta + transitionWidth * 0.5) / transitionWidth));
  const zone = delta >= 0 ? 'rain' : 'dry';
  return {
    boundaryX,
    delta,
    zone,
    wetness: blend,
    warmth: 1 - blend,
  };
}

export function createDeterministicRng(seed = 1) {
  let raw = Math.floor(Number(seed) || 1) >>> 0;
  if (raw === 0) raw = 0x6d2b79f5;
  return {
    seed: raw,
    state: raw,
    pulls: 0,
  };
}

export function pullDeterministicFloat(rng) {
  if (!rng || typeof rng.state !== 'number') {
    return 0.5;
  }
  rng.state = (rng.state + 0x6d2b79f5) >>> 0;
  let t = rng.state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  rng.pulls = (rng.pulls || 0) + 1;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function computeStoneContractExposure(wetness, washProgress, isWashed) {
  const base = Math.max(0, Math.min(1, wetness * 0.48 + washProgress * 0.64));
  const boosted = isWashed ? Math.max(0.92, base) : base;
  const chalkOpacity = Math.max(0.08, Math.min(0.96, 1.0 - boosted * 0.86));
  const emeraldGlow = Math.max(0.18, Math.min(1.0, boosted));
  return {
    ratio: boosted,
    chalkOpacity,
    emeraldGlow,
    readable: boosted >= 0.65,
  };
}

function getSplitStylePreset(zone) {
  return ZONE_PALETTE_HINTS[zone] || ZONE_PALETTE_HINTS.dry;
}

export function describeRainlineSurfaceState(x, y, washProgress) {
  const sample = sampleRainlineZone(x, y, 0.56, DEFAULT_EAVES_PIVOT_X);
  const exposure = computeStoneContractExposure(sample.wetness, washProgress, washProgress >= 0.85);
  const hint = getSplitStylePreset(sample.zone);
  return {
    zone: sample.zone,
    label: hint.label,
    readable: exposure.readable,
    chalkOpacity: exposure.chalkOpacity,
  };
}

const DEFAULT_EAVES_PIVOT_X = 334;
const DEFAULT_VIEW_TOP = 32;
const DEFAULT_VIEW_BOTTOM = 504;

const ZONE_PALETTE_HINTS = {
  dry: {
    label: 'Dry Cedar Eaves',
    tint: '#e9ab56',
  },
  rain: {
    label: 'Monsoon Silver Rain',
    tint: '#8fd8e8',
  },
};
