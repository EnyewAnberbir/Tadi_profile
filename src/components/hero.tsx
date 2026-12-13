"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import portrait from "../assets/tadi-portrait.jpg";
import { profile } from "../lib/data";
import { useLoaded } from "../lib/loaded";
import { ArrowRight, ArrowUpRight } from "./icons";
import { Magnetic } from "./magnetic";
import { EASE } from "./reveal";
import { scrollToTarget } from "./smooth-scroll";

const line: Variants = {
  hidden: { y: "115%", rotate: 4 },
  show: (i: number) => ({ y: "0%", rotate: 0, transition: { duration: 1.15, delay: 0.15 + i * 0.12, ease: EASE } }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: d, ease: EASE } }),
};

export function Hero() {
  const loaded = useLoaded();
  const ref = useRef<HTMLElement>(null);
  const state = loaded ? "show" : "hidden";

  // Pointer parallax for the circles and the portrait.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const goldX = useTransform(sx, (v) => v * 40);
  const goldY = useTransform(sy, (v) => v * 40);
  const slateX = useTransform(sx, (v) => v * -30);
  const slateY = useTransform(sy, (v) => v * -30);
  const picX = useTransform(sx, (v) => v * -14);
  const picY = useTransform(sy, (v) => v * -14);

  // Scroll parallax as the hero leaves the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const goldScroll = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const slateScroll = useTransform(scrollYProgress, [0, 1], [0, -160]);

  const [years, setYears] = useState(0);
  useEffect(() => {
    if (!loaded) return;
    const c = animate(0, profile.years, {
      duration: 1.6,
      delay: 0.9,
      ease: "easeOut",
      onUpdate: (v) => setYears(Math.round(v)),
    });
    return () => c.stop();
  }, [loaded]);

  return (
    <section
      id="top"
      ref={ref}
      className="hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <motion.div style={{ y: goldScroll, position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <motion.div
          className="blob blob-gold"
          style={{ x: goldX, y: goldY }}
          initial={{ scale: 0 }}
          animate={loaded ? { scale: 1 } : undefined}
          transition={{ duration: 1.4, ease: EASE }}
        />
      </motion.div>
      <motion.div style={{ y: slateScroll, position: "absolute", inset: 0, pointerEvents: "none" }} aria-hidden>
        <motion.div
          className="blob blob-slate"
          style={{ x: slateX, y: slateY }}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={loaded ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
        />
      </motion.div>
      <motion.div
        className="blob blob-ring"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        aria-hidden
      />

      <div className="container">
        <motion.div className="hero-grid" style={{ y: contentY, opacity: contentOpacity }}>
          <div>
            <motion.div className="hero-tag eyebrow" variants={fade} custom={0.1} initial="hidden" animate={state}>
              <i aria-hidden /> Available for freelance work
            </motion.div>

            <h1 className="display" aria-label={profile.role}>
              {[
                <>Graphic</>,
                <>
                  Designer <span className="amp">&amp;</span>
                </>,
                <span className="outline">Photographer</span>,
              ].map((content, i) => (
                <span className="line" key={i} aria-hidden>
                  <motion.span variants={line} custom={i} initial="hidden" animate={state}>
                    {content}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div className="hero-sub" variants={fade} custom={0.65} initial="hidden" animate={state}>
              <div className="years">
                <b>{years}+</b>
                <span>
                  Years
                  <br />
                  Experience
                </span>
              </div>
              <p>{profile.tagline}</p>
            </motion.div>

            <motion.div className="hero-cta" variants={fade} custom={0.8} initial="hidden" animate={state}>
              <Magnetic>
                <a
                  href="#work"
                  className="btn btn-gold"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("work");
                  }}
                >
                  View my work <ArrowRight size={16} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="btn btn-ghost"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("contact");
                  }}
                >
                  Get in touch <ArrowUpRight size={16} />
                </a>
              </Magnetic>
            </motion.div>

            <motion.p className="hero-bg-note" variants={fade} custom={0.95} initial="hidden" animate={state}>
              Professional Background: <b>{profile.background}</b>
            </motion.p>
          </div>

          <motion.div className="portrait-wrap" style={{ y: portraitY }}>
            <motion.div
              style={{ position: "absolute", inset: 0, x: picX, y: picY }}
              initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
              animate={loaded ? { scale: 1, opacity: 1, rotate: 0 } : undefined}
              transition={{ duration: 1.4, delay: 0.25, ease: EASE }}
            >
              <svg className="orbit-text" viewBox="0 0 200 200" aria-hidden>
                <defs>
                  <path id="orbit" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                </defs>
                <text>
                  <textPath href="#orbit" textLength="550" lengthAdjust="spacing">
                    Creative Designer • Photographer • Creative Portfolio •
                  </textPath>
                </text>
              </svg>
              <div className="portrait">
                <div className="portrait-inner">
                  <Image
                    src={portrait}
                    alt={`${profile.name}, graphic designer and photographer`}
                    sizes="(max-width: 860px) 60vw, 300px"
                    quality={90}
                    placeholder="blur"
                    preload
                  />
                </div>
              </div>
              <motion.div
                className="portrait-badge"
                initial={{ scale: 0, rotate: -90 }}
                animate={loaded ? { scale: 1, rotate: 0 } : undefined}
                transition={{ type: "spring", stiffness: 180, damping: 14, delay: 1.1 }}
                whileHover={{ rotate: 12, scale: 1.08 }}
              >
                <span>
                  <b>{years}+</b>
                  Years of
                  <br />
                  creating
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero-foot"
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : undefined}
        transition={{ delay: 1.3, duration: 1 }}
      >
        <div className="container">
          <span className="scroll-hint">
            <i aria-hidden /> Scroll to explore
          </span>
          <span>Graphic Design • Photography • Visual Communication</span>
        </div>
      </motion.div>
    </section>
  );
}
