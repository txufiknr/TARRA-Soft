export async function loadMotionEngine() {
  const [gsapModule, scrollModule] = await Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
  ]);

  gsapModule.gsap.registerPlugin(scrollModule.ScrollTrigger);

  return {
    gsap: gsapModule.gsap,
    ScrollTrigger: scrollModule.ScrollTrigger,
  };
}

export type MotionEngine = Awaited<ReturnType<typeof loadMotionEngine>>;

export function mountScrollReveals(engine: MotionEngine, scope: ParentNode): void {
  const elements = scope.querySelectorAll<HTMLElement>("[data-reveal]");

  elements.forEach((element) => {
    engine.gsap.fromTo(
      element,
      { y: 34, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.82,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: element,
          start: "top 87%",
          once: true,
        },
      },
    );
  });
}
