import { setMotionState } from "./motion-bus";

/**
 * Owns the single hero pointer listener. Fine-pointer and reduced-motion
 * preference changes are handled while the page is open.
 */
export function bindHeroPointerInput(target: HTMLElement): () => void {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let attached = false;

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

  const reset = () => setMotionState({ pointerX: 0, pointerY: 0, pointerActive: 0 });

  const synchronize = () => {
    const shouldAttach = finePointer.matches && !reducedMotion.matches;
    if (shouldAttach === attached) return;

    attached = shouldAttach;
    if (attached) {
      target.addEventListener("pointermove", update, { passive: true });
      target.addEventListener("pointerleave", reset, { passive: true });
    } else {
      target.removeEventListener("pointermove", update);
      target.removeEventListener("pointerleave", reset);
      reset();
    }
  };

  finePointer.addEventListener("change", synchronize);
  reducedMotion.addEventListener("change", synchronize);
  synchronize();

  return () => {
    finePointer.removeEventListener("change", synchronize);
    reducedMotion.removeEventListener("change", synchronize);
    if (attached) {
      target.removeEventListener("pointermove", update);
      target.removeEventListener("pointerleave", reset);
    }
    attached = false;
    reset();
  };
}
