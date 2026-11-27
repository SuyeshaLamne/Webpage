"use client";

import { setAmbientMuffled } from "./ambientAudio";

/**
 * Shared hover-transition target, read every frame by the camera rig (eases
 * flight to a stop) and the flower field (disperses outward). 0 = flying, 1 = paused/dispersed.
 */
export const transition = { target: 0, value: 0 };

export function startHoverTransition() {
  transition.target = 1;
  setAmbientMuffled(true);
}

export function stopHoverTransition() {
  transition.target = 0;
  setAmbientMuffled(false);
}
