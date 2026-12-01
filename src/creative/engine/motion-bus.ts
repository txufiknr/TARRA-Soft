"use client";

export type MotionState = {
  heroIntro: number;
  scrollProgress: number;
  pointerX: number;
  pointerY: number;
  pointerActive: number;
};

const state: MotionState = {
  heroIntro: 0,
  scrollProgress: 0,
  pointerX: 0,
  pointerY: 0,
  pointerActive: 0,
};

type Listener = (next: Readonly<MotionState>) => void;
const listeners = new Set<Listener>();

export function getMotionState(): Readonly<MotionState> {
  return state;
}

export function setMotionState(patch: Partial<MotionState>): void {
  let changed = false;
  for (const [key, value] of Object.entries(patch) as [keyof MotionState, number][]) {
    if (state[key] !== value) {
      state[key] = value;
      changed = true;
    }
  }
  if (!changed) return;
  listeners.forEach((listener) => listener(state));
}

export function subscribeToMotion(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
