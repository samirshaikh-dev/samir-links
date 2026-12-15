"use client";

import Lenis from "lenis";
import { useEffect } from "react";

const REDUCE_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mq = window.matchMedia(REDUCE_MOTION_QUERY);
    let lenis = null;
    let rafId = null;

    function startLenis() {
      if (lenis || mq.matches) return;
      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      function raf(time) {
        if (!lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    }

    function stopLenis() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    }

    function handleChange() {
      if (mq.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    }

    startLenis();
    mq.addEventListener("change", handleChange);

    return () => {
      mq.removeEventListener("change", handleChange);
      stopLenis();
    };
  }, []);

  return null;
}
