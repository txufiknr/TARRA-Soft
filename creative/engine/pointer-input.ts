import { setMotionState } from "./motion-bus";

/**
 * Installs the single authoritative pointer listener for the hero scene group.
 * All WebGL layers consume this normalized input through the shared motion bus.
 */
export function bindHeroPointerInput(target: HTMLElement): () => void {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!finePointer.matches) return () => undefined;

  const update = (event: PointerEvent) => {
    const bounds = target.getBoundingClientRect();
    if (bounds.width <= 0 || bounds.height <= 0) return;

    const inside =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom;

    setMotionState({
      pointerX: inside ? ((event.clientX - bounds.left) / bounds.width) * 2 - 1 : 0,
      pointerY: inside ? 1 - ((event.clientY - bounds.top) / bounds.height) * 2 : 0,
      pointerActive: inside ? 1 : 0,
    });
  };

  const reset = () => setMotionState({ pointerActive: 0 });

  target.addEventListener("pointermove", update, { passive: true });
  target.addEventListener("pointerleave", reset, { passive: true });

  return () => {
    target.removeEventListener("pointermove", update);
    target.removeEventListener("pointerleave", reset);
    reset();
  };
}
