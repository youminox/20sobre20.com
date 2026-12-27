"use client";

/**
 * Synthesizes a realistic, organic heavy-cotton paper page-turn sound (~220ms)
 * using the Web Audio API (zero external audio file downloads, 0ms latency).
 * Automatically unlocks AudioContext on the visitor's first gesture anywhere on the page.
 */

type AudioContextCtor = typeof AudioContext;

let sharedCtx: AudioContext | null = null;
let lastPlayedMs = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (sharedCtx) return sharedCtx;
  try {
    const win = window as unknown as {
      AudioContext?: AudioContextCtor;
      webkitAudioContext?: AudioContextCtor;
    };
    const Ctor = win.AudioContext || win.webkitAudioContext;
    if (!Ctor) return null;
    sharedCtx = new Ctor();
    return sharedCtx;
  } catch {
    return null;
  }
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  // Gently pink-weighted noise so it sounds like fibrous cotton paper rather than harsh static
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.950 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.42) * 0.58;
  }
  return buffer;
}

function schedulePaperTurn(ctx: AudioContext, volumeScale = 1): void {
  const now = ctx.currentTime;
  const jitter = 0.93 + Math.random() * 0.14;

  const master = ctx.createGain();
  master.gain.setValueAtTime(Math.max(0.05, Math.min(1.2, volumeScale)), now);
  master.connect(ctx.destination);

  // Layer 1: Crisp corner lift transient (0–36ms)
  const liftSrc = ctx.createBufferSource();
  liftSrc.buffer = createNoiseBuffer(ctx, 0.045);
  const liftFilter = ctx.createBiquadFilter();
  liftFilter.type = "highpass";
  liftFilter.frequency.setValueAtTime(1550 * jitter, now);
  const liftGain = ctx.createGain();
  liftGain.gain.setValueAtTime(0.0001, now);
  liftGain.gain.linearRampToValueAtTime(0.045, now + 0.006);
  liftGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
  liftSrc.connect(liftFilter);
  liftFilter.connect(liftGain);
  liftGain.connect(master);
  liftSrc.start(now);
  liftSrc.stop(now + 0.04);

  // Layer 2: Main paper-air arc & leaf rustle (12–210ms)
  const arcSrc = ctx.createBufferSource();
  arcSrc.buffer = createNoiseBuffer(ctx, 0.22);
  const arcFilter = ctx.createBiquadFilter();
  arcFilter.type = "bandpass";
  arcFilter.Q.setValueAtTime(1.3, now + 0.012);
  arcFilter.frequency.setValueAtTime(420 * jitter, now + 0.012);
  arcFilter.frequency.exponentialRampToValueAtTime(1320 * jitter, now + 0.088);
  arcFilter.frequency.exponentialRampToValueAtTime(480 * jitter, now + 0.205);

  const arcGain = ctx.createGain();
  arcGain.gain.setValueAtTime(0.0001, now + 0.012);
  arcGain.gain.linearRampToValueAtTime(0.15, now + 0.056);
  arcGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.208);

  arcSrc.connect(arcFilter);
  if (typeof ctx.createStereoPanner === "function") {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(0.2, now + 0.012);
    panner.pan.linearRampToValueAtTime(-0.2, now + 0.205);
    arcFilter.connect(panner);
    panner.connect(arcGain);
  } else {
    arcFilter.connect(arcGain);
  }
  arcGain.connect(master);
  arcSrc.start(now + 0.012);
  arcSrc.stop(now + 0.215);

  // Layer 3: Heavy paper sheet settling flat (145–232ms)
  const settleSrc = ctx.createBufferSource();
  settleSrc.buffer = createNoiseBuffer(ctx, 0.1);
  const settleFilter = ctx.createBiquadFilter();
  settleFilter.type = "lowpass";
  settleFilter.frequency.setValueAtTime(310 * jitter, now + 0.145);
  const settleGain = ctx.createGain();
  settleGain.gain.setValueAtTime(0.0001, now + 0.145);
  settleGain.gain.linearRampToValueAtTime(0.05, now + 0.172);
  settleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.232);
  settleSrc.connect(settleFilter);
  settleFilter.connect(settleGain);
  settleGain.connect(master);
  settleSrc.start(now + 0.145);
  settleSrc.stop(now + 0.238);
}

/**
 * Unlocks Web Audio on the first user gesture anywhere on the page
 * so scroll-driven page flips can also play the paper turn sound seamlessly.
 */
export function setupPageFlipAudioUnlock(): () => void {
  if (typeof window === "undefined") return () => {};

  const unlock = () => {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    if (ctx.state === "running") {
      cleanup();
    }
  };

  const cleanup = () => {
    window.removeEventListener("pointerdown", unlock);
    window.removeEventListener("touchstart", unlock);
    window.removeEventListener("keydown", unlock);
  };

  window.addEventListener("pointerdown", unlock, { passive: true });
  window.addEventListener("touchstart", unlock, { passive: true });
  window.addEventListener("keydown", unlock, { passive: true });

  return cleanup;
}

/**
 * Plays the synthesized paper page-turn sound.
 * Pass `forceUnlock = true` when called inside a direct click/tap handler.
 */
export function playPageFlipSound(forceUnlock = false, volumeScale = 1): void {
  if (typeof window === "undefined") return;
  const nowMs = Date.now();
  if (nowMs - lastPlayedMs < 140) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (ctx.state === "running") {
      lastPlayedMs = nowMs;
      schedulePaperTurn(ctx, volumeScale);
      return;
    }
    if (forceUnlock && ctx.state === "suspended") {
      lastPlayedMs = nowMs;
      ctx
        .resume()
        .then(() => {
          try {
            schedulePaperTurn(ctx, volumeScale);
          } catch {
            // ignore audio scheduling failure
          }
        })
        .catch(() => {});
    }
  } catch {
    // Never break UI interactivity if audio fails
  }
}
