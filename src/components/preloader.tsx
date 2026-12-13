"use client";

import { AnimatePresence, animate, motion } from "motion/react";
import { useEffect, useState } from "react";
import { markLoaded } from "../lib/loaded";

const WORD = "TADIWOS".split("");

export function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      markLoaded();
      return;
    }
    const controls = animate(0, 100, {
      duration: 2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        setDone(true);
        // Start the page entrance while the loader is still closing, so the two overlap.
        setTimeout(markLoaded, 250);
      },
    });
    return () => controls.stop();
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          aria-label="Loading portfolio"
          role="status"
        >
          <motion.div
            className="loader-circle"
            initial={{ scale: 0, x: "-38vw", y: "-30vh" }}
            animate={{ scale: 1, x: "-38vw", y: "-30vh" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden
          />
          <div className="loader-inner">
            <div className="loader-word display" aria-hidden>
              {WORD.map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={i >= 4 ? { color: "var(--gold)" } : undefined}
                >
                  {ch}
                </motion.span>
              ))}
            </div>
            <div className="loader-bar" aria-hidden>
              <motion.i style={{ scaleX: count / 100 }} />
            </div>
            <div className="loader-count">{String(count).padStart(3, "0")}%</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
