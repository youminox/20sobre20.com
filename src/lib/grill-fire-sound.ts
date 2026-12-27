"use client";

/**
 * Synthesizes a realistic "fogón de parrilla" (steakhouse grill burner + hot cast-iron
 * sizzle + quebracho charcoal ember crackles) via the Web Audio API.
 * - Zero external audio downloads, 0ms latency, fully wrapped for cross-browser safety.
 * - Supports both dramatic flare-up bursts (playGrillFlareUp) and a warm, living
 *   ambient grill bed (startGrillAmbient / setGrillAmbientScale / stopGrillAmbient).
 */

type AudioContextCtor = typeof AudioContext;

let fireCtx: AudioContext | null = null;
let lastFlareMs = 0;

interface AmbientFireRig {
  source: AudioBufferSourceNode;
  lfoSlow: OscillatorNode;
  lfoFast: OscillatorNode;
  masterGain: GainNode;
  crackleTimer: number;
}

let ambientRig: AmbientFireRig | null = null;
let ambientVisibilityScale = 1;
const AMBIENT_BASE_GAIN = 0.85;

function getFireAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (fireCtx) return fireCtx;
  try {
    const win = window as unknown as {
      AudioContext?: AudioContextCtor;
      webkitAudioContext?: AudioContextCtor;
    };
    const Ctor = win.AudioContext || win.webkitAudioContext;
    if (!Ctor) return null;
    fireCtx = new Ctor();
    return fireCtx;
  } catch {
    return null;
  }
}

/**
 * Generates warm brown-weighted noise (deep fire body) with seamless loop edges.
 */
function createBrownNoiseBuffer(ctx: AudioContext, durationSec: number, seamless = false): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.045 * white) / 1.045;
    // Blend a touch of white for crisp upper-spectrum sear availability
    data[i] = Math.max(-1, Math.min(1, lastOut * 3.1 + white * 0.14));
  }

  if (seamless && length > 2048) {
    const fadeLen = Math.min(2048, Math.floor(length / 10));
    for (let i = 0; i < fadeLen; i++) {
      const t = i / fadeLen;
      data[length - fadeLen + i] = data[length - fadeLen + i] * (1 - t) + data[i] * t;
    }
  }

  return buffer;
}

/**
 * Generates crisp white/pink noise for cast-iron sear & charcoal sparks.
 */
function createCrispNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function scheduleSingleCrackle(
  ctx: AudioContext,
  dest: AudioNode,
  startTime: number,
  gainPeak = 0.09
): void {
  const dur = 0.005 + Math.random() * 0.006;
  const src = ctx.createBufferSource();
  src.buffer = createCrispNoiseBuffer(ctx, dur + 0.004);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1300 + Math.random() * 2300, startTime);
  filter.Q.setValueAtTime(3.2, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(gainPeak * (0.65 + Math.random() * 0.65), startTime + 0.0014);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

  src.connect(filter);
  if (typeof ctx.createStereoPanner === "function") {
    const pan = ctx.createStereoPanner();
    pan.pan.setValueAtTime((Math.random() - 0.5) * 0.7, startTime);
    filter.connect(pan);
    pan.connect(gain);
  } else {
    filter.connect(gain);
  }
  gain.connect(dest);
  src.start(startTime);
  src.stop(startTime + dur + 0.003);
}

function scheduleGrillFlareUpNodes(ctx: AudioContext, intensityScale = 1): void {
  const now = ctx.currentTime;
  const jitter = 0.92 + Math.random() * 0.16;
  const clampedScale = Math.max(0.85, Math.min(1.3, intensityScale));

  const master = ctx.createGain();
  master.gain.setValueAtTime(clampedScale, now);
  master.connect(ctx.destination);

  // 1. Sub-thump ignition ("boom" suave al avivar el fogón, 0–150ms)
  const thumpSrc = ctx.createBufferSource();
  thumpSrc.buffer = createBrownNoiseBuffer(ctx, 0.18);
  const thumpFilter = ctx.createBiquadFilter();
  thumpFilter.type = "lowpass";
  thumpFilter.frequency.setValueAtTime(135 * jitter, now);
  thumpFilter.Q.setValueAtTime(1.4, now);
  const thumpGain = ctx.createGain();
  thumpGain.gain.setValueAtTime(0.0001, now);
  thumpGain.gain.linearRampToValueAtTime(0.24, now + 0.028);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.155);
  thumpSrc.connect(thumpFilter);
  thumpFilter.connect(thumpGain);
  thumpGain.connect(master);
  thumpSrc.start(now);
  thumpSrc.stop(now + 0.17);

  // 2. Turbulent Fogón Flame Whoosh (0–1.25s with LFO flame flutter)
  const whooshSrc = ctx.createBufferSource();
  whooshSrc.buffer = createBrownNoiseBuffer(ctx, 1.35);
  const whooshFilter = ctx.createBiquadFilter();
  whooshFilter.type = "bandpass";
  whooshFilter.Q.setValueAtTime(0.85, now);
  whooshFilter.frequency.setValueAtTime(150 * jitter, now);
  whooshFilter.frequency.exponentialRampToValueAtTime(640 * jitter, now + 0.115);
  whooshFilter.frequency.exponentialRampToValueAtTime(215 * jitter, now + 0.65);
  whooshFilter.frequency.exponentialRampToValueAtTime(130 * jitter, now + 1.24);

  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.setValueAtTime(6.5 * jitter, now);
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.setValueAtTime(55, now);
  lfo.connect(lfoDepth);
  lfoDepth.connect(whooshFilter.frequency);

  const whooshGain = ctx.createGain();
  whooshGain.gain.setValueAtTime(0.0001, now);
  whooshGain.gain.linearRampToValueAtTime(0.26, now + 0.095);
  whooshGain.gain.linearRampToValueAtTime(0.12, now + 0.48);
  whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

  whooshSrc.connect(whooshFilter);
  whooshFilter.connect(whooshGain);
  whooshGain.connect(master);
  whooshSrc.start(now);
  whooshSrc.stop(now + 1.3);
  lfo.start(now);
  lfo.stop(now + 1.3);

  // 3. Hot Cast-Iron Skillet Sizzle (40ms–1.45s)
  const sizzleSrc = ctx.createBufferSource();
  sizzleSrc.buffer = createCrispNoiseBuffer(ctx, 1.48);
  const sizzleFilter = ctx.createBiquadFilter();
  sizzleFilter.type = "bandpass";
  sizzleFilter.frequency.setValueAtTime(3400 * jitter, now + 0.04);
  sizzleFilter.Q.setValueAtTime(0.9, now + 0.04);
  const sizzleGain = ctx.createGain();
  sizzleGain.gain.setValueAtTime(0.0001, now + 0.04);
  sizzleGain.gain.linearRampToValueAtTime(0.038, now + 0.16);
  sizzleGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
  sizzleSrc.connect(sizzleFilter);
  sizzleFilter.connect(sizzleGain);
  sizzleGain.connect(master);
  sizzleSrc.start(now + 0.04);
  sizzleSrc.stop(now + 1.48);

  // 4. Organic Quebracho Charcoal Ember Pops & Sparks
  const crackleCount = 9;
  for (let i = 0; i < crackleCount; i++) {
    const offset = 0.04 + Math.random() * 1.12;
    scheduleSingleCrackle(ctx, master, now + offset, 0.085);
  }
}

/**
 * Fires an immediate dramatic "fogón de parrilla" flare-up + sizzle + crackles burst.
 */
export function playGrillFlareUp(forceUnlock = true, intensityScale = 1): void {
  if (typeof window === "undefined") return;
  const nowMs = Date.now();
  if (nowMs - lastFlareMs < 85) return;

  const ctx = getFireAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === "running") {
      lastFlareMs = nowMs;
      scheduleGrillFlareUpNodes(ctx, intensityScale);
      return;
    }
    if (forceUnlock && ctx.state === "suspended") {
      lastFlareMs = nowMs;
      ctx
        .resume()
        .then(() => {
          try {
            scheduleGrillFlareUpNodes(ctx, intensityScale);
          } catch {
            // ignore audio scheduling failure
          }
        })
        .catch(() => {});
    }
  } catch {
    // Never break UI if Web Audio fails
  }
}

function buildAmbientFireRig(ctx: AudioContext): void {
  if (ambientRig) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.setTargetAtTime(AMBIENT_BASE_GAIN * ambientVisibilityScale, now, 0.25);
  masterGain.connect(ctx.destination);

  const source = ctx.createBufferSource();
  source.buffer = createBrownNoiseBuffer(ctx, 3.0, true);
  source.loop = true;

  // Branch A: Low turbulent grill burner flame bed (dual-LFO flicker)
  const flameFilter = ctx.createBiquadFilter();
  flameFilter.type = "lowpass";
  flameFilter.frequency.setValueAtTime(230, now);
  flameFilter.Q.setValueAtTime(1.15, now);

  const lfoSlow = ctx.createOscillator();
  lfoSlow.type = "sine";
  lfoSlow.frequency.setValueAtTime(3.1, now);
  const lfoSlowGain = ctx.createGain();
  lfoSlowGain.gain.setValueAtTime(48, now);
  lfoSlow.connect(lfoSlowGain);
  lfoSlowGain.connect(flameFilter.frequency);

  const lfoFast = ctx.createOscillator();
  lfoFast.type = "sine";
  lfoFast.frequency.setValueAtTime(7.4, now);
  const lfoFastGain = ctx.createGain();
  lfoFastGain.gain.setValueAtTime(24, now);
  lfoFast.connect(lfoFastGain);
  lfoFastGain.connect(flameFilter.frequency);

  const flameGain = ctx.createGain();
  flameGain.gain.setValueAtTime(0.095, now);

  source.connect(flameFilter);
  flameFilter.connect(flameGain);
  flameGain.connect(masterGain);

  // Branch B: Gentle cast-iron steak sizzle bed
  const sizzleFilter = ctx.createBiquadFilter();
  sizzleFilter.type = "bandpass";
  sizzleFilter.frequency.setValueAtTime(3100, now);
  sizzleFilter.Q.setValueAtTime(0.8, now);
  const sizzleGain = ctx.createGain();
  sizzleGain.gain.setValueAtTime(0.011, now);

  source.connect(sizzleFilter);
  sizzleFilter.connect(sizzleGain);
  sizzleGain.connect(masterGain);

  source.start(now);
  lfoSlow.start(now);
  lfoFast.start(now);

  // Branch C: Occasional organic charcoal pops while Hero is visible
  const crackleTimer = window.setInterval(() => {
    if (!fireCtx || !ambientRig || fireCtx.state !== "running") return;
    if (ambientVisibilityScale < 0.2) return;
    if (Math.random() > 0.65) return;
    try {
      const t = fireCtx.currentTime;
      scheduleSingleCrackle(fireCtx, ambientRig.masterGain, t + 0.01, 0.052);
      if (Math.random() < 0.38) {
        scheduleSingleCrackle(fireCtx, ambientRig.masterGain, t + 0.14 + Math.random() * 0.18, 0.04);
      }
    } catch {
      // ignore crackle error
    }
  }, 650);

  ambientRig = {
    source,
    lfoSlow,
    lfoFast,
    masterGain,
    crackleTimer,
  };
}

/**
 * Starts the continuous warm grill-burner & charcoal ambience.
 */
export function startGrillAmbient(): void {
  if (typeof window === "undefined") return;
  const ctx = getFireAudioContext();
  if (!ctx) return;

  try {
    if (ambientRig) {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      ambientRig.masterGain.gain.setTargetAtTime(
        AMBIENT_BASE_GAIN * ambientVisibilityScale,
        ctx.currentTime,
        0.15
      );
      return;
    }

    if (ctx.state === "running") {
      buildAmbientFireRig(ctx);
      return;
    }

    ctx
      .resume()
      .then(() => {
        try {
          if (fireCtx) buildAmbientFireRig(fireCtx);
        } catch {
          // ignore
        }
      })
      .catch(() => {});
  } catch {
    // ignore
  }
}

/**
 * Smoothly adjusts ambient grill volume as the user scrolls away from or back into the Hero.
 */
export function setGrillAmbientScale(scale: number): void {
  ambientVisibilityScale = Math.max(0, Math.min(1, scale));
  if (!fireCtx || !ambientRig) return;
  try {
    ambientRig.masterGain.gain.setTargetAtTime(
      AMBIENT_BASE_GAIN * ambientVisibilityScale,
      fireCtx.currentTime,
      0.12
    );
  } catch {
    // ignore
  }
}

/**
 * Smoothly fades out and tears down the ambient grill sound (e.g. mute or unmount).
 */
export function stopGrillAmbient(): void {
  if (!ambientRig) return;
  const rig = ambientRig;
  ambientRig = null;

  try {
    window.clearInterval(rig.crackleTimer);
  } catch {
    // ignore
  }

  try {
    if (fireCtx) {
      const now = fireCtx.currentTime;
      rig.masterGain.gain.cancelScheduledValues(now);
      rig.masterGain.gain.setTargetAtTime(0.0001, now, 0.03);
      window.setTimeout(() => {
        try {
          rig.source.stop();
          rig.lfoSlow.stop();
          rig.lfoFast.stop();
          rig.masterGain.disconnect();
        } catch {
          // already stopped
        }
      }, 120);
    } else {
      rig.source.stop();
      rig.lfoSlow.stop();
      rig.lfoFast.stop();
      rig.masterGain.disconnect();
    }
  } catch {
    // ignore cleanup failure
  }
}
