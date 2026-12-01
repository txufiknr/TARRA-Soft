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

/**
 * Returns the current imperative motion snapshot. Scene render loops read this
 * once per frame; it is intentionally not Vue-reactive.
 */
export function getMotionState(): Readonly<MotionState> {
  return state;
}

/** Updates only the shared intent values consumed by the hero scene. */
export function setMotionState(patch: Partial<MotionState>): void {
  for (const [key, value] of Object.entries(patch) as [keyof MotionState, number][]) {
    state[key] = value;
  }
}
