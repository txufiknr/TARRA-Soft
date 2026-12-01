"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const MotionPreferenceContext = createContext(false);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPrefersReducedMotion(media.matches);
      document.documentElement.dataset.motion = media.matches ? "reduced" : "full";
    };

    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      delete document.documentElement.dataset.motion;
    };
  }, []);

  return (
    <MotionPreferenceContext.Provider value={prefersReducedMotion}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function useReducedMotionPreference(): boolean {
  return useContext(MotionPreferenceContext);
}
