"use client";

import { useLayoutEffect } from "react";

// The hero paint-in plays once per visit (Shan, 2026-12-24). A full page load is handled by the inline
// script in layout.tsx (runs before first paint); this covers arriving at "/" by in-app navigation.
export const INTRO_KEY = "empress.intro";

export default function HeroIntro() {
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_KEY)) document.documentElement.dataset.intro = "seen";
      else sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
  }, []);
  return null;
}
