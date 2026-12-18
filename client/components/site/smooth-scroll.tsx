"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Eases mouse-wheel scrolling. Touch screens and reduced-motion settings keep the browser's own scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      autoToggle: true, // stops while a menu or dialog locks the page
      allowNestedScroll: true, // lets panels with their own scrollbar scroll
      stopInertiaOnNavigate: true,
      lerp: 0.12,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
