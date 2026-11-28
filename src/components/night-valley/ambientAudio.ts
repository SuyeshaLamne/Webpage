"use client";

/**
 * A small synthesized nature soundscape — no external audio file, so no
 * licensing question. A looping brown-noise "wind through the valley" bed
 * with a slow breathing filter sweep, a bandpassed rustle/stream layer, and
 * occasional soft bird-chirp accents, all through a shared lowpass filter
 * that's used to muffle everything during the hover-pause transition.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let lowpass: BiquadFilterNode | null = null;
let chirpTimer: ReturnType<typeof setTimeout> | null = null;
let muted = true;
let started = false;
const OPEN_CUTOFF = 2600;
const MUFFLED_CUTOFF = 420;

function createNoiseBuffer(context: AudioContext, seconds: number): AudioBuffer {
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    data[i] = lastOut * 3.2;
  }
  return buffer;
}

function startWindLayer(context: AudioContext, destination: AudioNode) {
  const buffer = createNoiseBuffer(context, 6);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const windFilter = context.createBiquadFilter();
  windFilter.type = "lowpass";
  windFilter.frequency.value = 700;

  const breathe = context.createOscillator();
  breathe.frequency.value = 0.045;
  const breatheGain = context.createGain();
  breatheGain.gain.value = 260;
  breathe.connect(breatheGain);
  breatheGain.connect(windFilter.frequency);

  const gain = context.createGain();
  gain.gain.value = 0.16;

  source.connect(windFilter);
  windFilter.connect(gain);
  gain.connect(destination);

  source.start();
  breathe.start();
}

function startRustleLayer(context: AudioContext, destination: AudioNode) {
  const buffer = createNoiseBuffer(context, 5);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const bandpass = context.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = 1100;
  bandpass.Q.value = 0.6;

  const drift = context.createOscillator();
  drift.frequency.value = 0.03;
  const driftGain = context.createGain();
  driftGain.gain.value = 300;
  drift.connect(driftGain);
  driftGain.connect(bandpass.frequency);

  const gain = context.createGain();
  gain.gain.value = 0.045;

  source.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(destination);

  source.start();
  drift.start();
}

function scheduleChirps(context: AudioContext, destination: AudioNode) {
  const chirp = () => {
    const notes = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < notes; i++) {
      const start = context.currentTime + i * 0.14;
      const osc = context.createOscillator();
      osc.type = "sine";
      const base = 1600 + Math.random() * 900;
      osc.frequency.setValueAtTime(base, start);
      osc.frequency.exponentialRampToValueAtTime(base * 1.4, start + 0.05);
      osc.frequency.exponentialRampToValueAtTime(base * 0.9, start + 0.12);

      const gain = context.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.03, start + 0.02);
      gain.gain.linearRampToValueAtTime(0, start + 0.14);

      osc.connect(gain);
      gain.connect(destination);
      osc.start(start);
      osc.stop(start + 0.16);
    }

    chirpTimer = setTimeout(chirp, 4000 + Math.random() * 7000);
  };

  chirpTimer = setTimeout(chirp, 3000 + Math.random() * 4000);
}

export function initAmbientAudio() {
  if (started || typeof window === "undefined") return;
  started = true;

  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AudioCtx();

  master = ctx.createGain();
  master.gain.value = 0;

  lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = OPEN_CUTOFF;

  lowpass.connect(master);
  master.connect(ctx.destination);

  startWindLayer(ctx, lowpass);
  startRustleLayer(ctx, lowpass);
  scheduleChirps(ctx, lowpass);
}

export function isAmbientMuted() {
  return muted;
}

export function toggleAmbientMute(): boolean {
  if (!started) initAmbientAudio();
  if (!ctx || !master) return muted;
  if (ctx.state === "suspended") ctx.resume();

  muted = !muted;
  const target = muted ? 0 : 1;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.linearRampToValueAtTime(target, ctx.currentTime + 1.2);
  return muted;
}

/** Muffle the ambient track (hover-pause), or restore it. */
export function setAmbientMuffled(muffled: boolean) {
  if (!ctx || !lowpass) return;
  lowpass.frequency.cancelScheduledValues(ctx.currentTime);
  lowpass.frequency.linearRampToValueAtTime(muffled ? MUFFLED_CUTOFF : OPEN_CUTOFF, ctx.currentTime + 0.8);
}

export function disposeAmbientAudio() {
  if (chirpTimer) clearTimeout(chirpTimer);
  chirpTimer = null;
}
