export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.24,
    normal: 0.45,
    reveal: 0.78,
    cinematic: 1.45,
  },
  ease: {
    smooth: "power2.out",
    reveal: "power3.out",
    cinematic: "power3.inOut",
    settle: "expo.out",
    linear: "none",
  },
  stagger: {
    tight: 0.045,
    normal: 0.11,
    relaxed: 0.16,
  },
} as const;

export const motionSelectors = {
  heroKicker: ".hero-kicker",
  heroTitleLines: ".hero-title-line",
  heroSupporting: ".hero-description, .hero-actions, .hero-footnote",
  reveal: "[data-reveal]",
} as const;
