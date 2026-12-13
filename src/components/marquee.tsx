"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import { Star } from "./icons";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** An endless band of words that speeds up, and turns around, with the scroll. */
export function Marquee({
  words,
  speed = 3,
  alt = false,
  className,
}: {
  words: string[];
  speed?: number;
  alt?: boolean;
  className?: string;
}) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(alt ? -1 : 1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * -speed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = alt ? 1 : -1;
    else if (f > 0) dir.current = alt ? -1 : 1;
    move += dir.current * -speed * Math.abs(f) * (delta / 1000);
    base.set(base.get() + move);
  });

  // Four copies: the track loops after a quarter of its width.
  return (
    <div className={`marquee${alt ? " alt" : ""}${className ? ` ${className}` : ""}`} aria-hidden>
      <motion.div className="marquee-track" style={{ x }}>
        {[0, 1, 2, 3].map((k) => (
          <div className="marquee-item" key={k}>
            {words.map((w) => (
              <span key={w} style={{ display: "contents" }}>
                <span>{w}</span>
                <Star size={22} />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
