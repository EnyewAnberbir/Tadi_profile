"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useLoaded } from "../lib/loaded";

let current: Lenis | null = null;

const ease = (t: number) => 1 - Math.pow(1 - t, 4);

/** Scrolls to a section id (or a y offset) through Lenis when it runs. */
export function scrollToTarget(target: string | number) {
  const el = typeof target === "string" ? document.getElementById(target) : null;
  if (current) {
    current.scrollTo(el ?? (target as number), { duration: 1.6, easing: ease });
    return;
  }
  const top = el ? el.getBoundingClientRect().top + window.scrollY : (target as number);
  window.scrollTo({ top, behavior: "smooth" });
}

/** Holds the page still (for a modal) or lets it go again. */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (current) {
    if (locked) current.stop();
    else current.start();
  }
}

export function SmoothScroll() {
  const loaded = useLoaded();

  useEffect(() => {
    if (!loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      current = null;
    };
  }, [loaded]);

  return null;
}
