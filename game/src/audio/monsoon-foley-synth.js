export function triggerMonsoonFoleyCue(audioState, cueName, intensity = 0.7) {
  if (!audioState || audioState.muted || !audioState.ctx) {
    return { played: false, cueName };
  }
  const ctx = audioState.ctx;
  if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime || 0;
  const vol = Math.max(0.02, Math.min(0.45, intensity * 0.25));

  if (cueName === 'bamboo_clack' || cueName === 'pin_snap') {
    playToneBurst(ctx, now, 520, 290, 0.09, vol);
    playToneBurst(ctx, now + 0.06, 780, 410, 0.08, vol * 0.8);
  } else if (cueName === 'chalk_wash' || cueName === 'waterwheel_rush') {
    playFilteredNoise(ctx, audioState.noiseBuffer, now, 0.36, 980, vol);
  } else if (cueName === 'puddle_step') {
    playToneBurst(ctx, now, 340, 180, 0.055, vol * 0.5);
  } else if (cueName === 'story_chime' || cueName === 'verdict_bell') {
    playPentatonicChime(ctx, now, vol);
  } else {
    playToneBurst(ctx, now, 440, 440, 0.05, vol * 0.45);
  }

  return { played: true, cueName };
}

export function initMonsoonAudioGraph(windowObj = null) {
  const AudioCtor =
    windowObj && (windowObj.AudioContext || windowObj.webkitAudioContext);
  if (!AudioCtor) {
    return { ctx: null, muted: false, rainGain: null, noiseBuffer: null };
  }
  try {
    const ctx = new AudioCtor();
    const noiseBuffer = createDeterministicRainBuffer(ctx);
    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.035;
    rainGain.connect(ctx.destination);
    return { ctx, muted: false, rainGain, noiseBuffer };
  } catch {
    return { ctx: null, muted: false, rainGain: null, noiseBuffer: null };
  }
}

export function setMonsoonRainBedLevel(audioState, wetness = 0.5) {
  if (!audioState || !audioState.rainGain || !audioState.ctx) {
    return 0;
  }
  const target = audioState.muted ? 0 : Math.max(0.01, Math.min(0.12, wetness * 0.09));
  audioState.rainGain.gain.value = target;
  return target;
}

export function toggleMonsoonAudioMute(audioState) {
  if (!audioState) return true;
  audioState.muted = !audioState.muted;
  if (audioState.rainGain) {
    audioState.rainGain.gain.value = audioState.muted ? 0 : 0.035;
  }
  return audioState.muted;
}

function createDeterministicRainBuffer(ctx) {
  const sampleRate = ctx.sampleRate || 22050;
  const length = Math.floor(sampleRate * 0.8);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const channel = buffer.getChannelData(0);
  let seed = 0x51a79d13;
  for (let i = 0; i < length; i += 1) {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const unit = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    channel[i] = unit * 2 - 1;
  }
  return buffer;
}

function playToneBurst(ctx, startTime, startHz, endHz, duration, volume) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(startHz, startTime);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), startTime + duration);
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playFilteredNoise(ctx, buffer, startTime, duration, cutoffHz, volume) {
  if (!buffer) return;
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = cutoffHz;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(startTime);
  src.stop(startTime + duration + 0.02);
}

function playPentatonicChime(ctx, startTime, volume) {
  const notes = [523.25, 659.25, 783.99];
  for (let i = 0; i < notes.length; i += 1) {
    playToneBurst(ctx, startTime + i * 0.08, notes[i], notes[i], 0.24, volume * 0.7);
  }
}
