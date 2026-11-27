"use client";

/**
 * A small synthesized ambient pad — no external audio file. A few detuned
 * oscillators through a lowpass filter, with slow LFOs on pitch and the
 * filter cutoff so it breathes instead of droning flatly.
 */

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let lowpass: BiquadFilterNode | null = null;
let muted = true;
let started = false;
const OPEN_CUTOFF = 2200;
const MUFFLED_CUTOFF = 380;

function buildVoice(context: AudioContext, destination: AudioNode, freq: number, detune: number, gain: number) {
  const osc = context.createOscillator();
  osc.type = "sine";
  osc.frequency.value = freq;
  osc.detune.value = detune;

  const voiceGain = context.createGain();
  voiceGain.gain.value = gain;

  const lfo = context.createOscillator();
  lfo.frequency.value = 0.05 + Math.random() * 0.07;
  const lfoGain = context.createGain();
  lfoGain.gain.value = 3 + Math.random() * 4;
  lfo.connect(lfoGain);
  lfoGain.connect(osc.detune);

  osc.connect(voiceGain);
  voiceGain.connect(destination);
  osc.start();
  lfo.start();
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

  const root = 72; // low-ish drone root, Hz
  buildVoice(ctx, lowpass, root, 0, 0.05);
  buildVoice(ctx, lowpass, root * 1.5, -6, 0.035);
  buildVoice(ctx, lowpass, root * 2, 8, 0.025);
  buildVoice(ctx, lowpass, root * 3.002, 0, 0.015);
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
