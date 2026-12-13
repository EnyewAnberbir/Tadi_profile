"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { works } from "../lib/data";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, Plus } from "./icons";
import { Magnetic } from "./magnetic";
import { EASE, MaskLines, Reveal } from "./reveal";
import { lockScroll, scrollToTarget } from "./smooth-scroll";

export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  // The section is as tall as the track is wide, so scrolling down slides the track sideways.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const { scrollY } = useScroll();
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 40 });
  const skew = useTransform(velocity, [-2500, 0, 2500], [5, 0, -5]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setCurrent(Math.min(works.length, Math.max(1, Math.round(v * (works.length - 1)) + 1)));
  });

  const show = useCallback((i: number | null) => setOpen(i), []);

  useEffect(() => {
    if (open === null) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % works.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + works.length) % works.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const w = open === null ? null : works[open];

  return (
    <section
      id="work"
      ref={section}
      className="light work"
      style={{ height: distance ? `calc(100svh + ${distance}px)` : undefined }}
    >
      <div className="work-pin">
        <div className="container work-head">
          <div>
            <Reveal className="section-index">03 — Portfolio</Reveal>
            <MaskLines className="display" lines={["Selected", <span key="g" className="gold">graphic design</span>]} />
          </div>
          <div className="work-counter" aria-hidden>
            <span>{String(current).padStart(2, "0")}</span>
            <span className="bar">
              <motion.i style={{ scaleX: scrollYProgress }} />
            </span>
            <span style={{ opacity: 0.4 }}>{String(works.length).padStart(2, "0")}</span>
          </div>
        </div>

        <motion.div className="work-track" ref={track} style={{ x, skewX: skew }}>
          {works.map((work, i) => (
            <motion.button
              key={work.n}
              type="button"
              className={`work-card${work.wide ? " is-wide" : ""}`}
              style={work.wide ? ({ ["--r" as string]: work.image.width / work.image.height } as React.CSSProperties) : undefined}
              data-cursor="View"
              onClick={() => show(i)}
              initial={{ opacity: 0, y: 80, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1, delay: Math.min(i, 3) * 0.1, ease: EASE }}
              aria-label={`Open work ${work.n}: ${work.title}`}
            >
              <div className="work-frame">
                <span className="work-chip">WORK {work.n}</span>
                <Image
                  src={work.image}
                  alt={`${work.title} — ${work.kind}`}
                  sizes={work.wide ? "(max-width: 860px) 92vw, 900px" : "(max-width: 860px) 70vw, 380px"}
                  style={work.crop ? { objectPosition: work.crop.position } : undefined}
                  placeholder="blur"
                  quality={90}
                />
                <span className="work-view" aria-hidden>
                  <Plus size={22} />
                </span>
              </div>
              <div className="work-meta">
                <h3>{work.title}</h3>
                <span>{work.kind}</span>
              </div>
            </motion.button>
          ))}

          <div className="work-end">
            <span className="eyebrow gold" style={{ position: "relative", zIndex: 1 }}>
              Next up
            </span>
            <h3>
              Your
              <br />
              project
              <br />
              could be
              <br />
              <span className="gold">next.</span>
            </h3>
            <Magnetic>
              <a
                href="#contact"
                className="btn btn-gold"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("contact");
                }}
              >
                Start a project <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {w && open !== null && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={w.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <button className="round-btn lightbox-close" aria-label="Close" onClick={() => setOpen(null)}>
              <Close size={20} />
            </button>
            <div className={`lightbox-inner${w.wide ? " is-wide" : ""}`} onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={w.n}
                  className="lightbox-img"
                  style={{ ["--w" as string]: w.image.width, ["--h" as string]: w.crop?.height ?? w.image.height } as React.CSSProperties}
                  initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.95, rotate: 2 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <Image
                    src={w.image}
                    alt={`${w.title} — ${w.kind}`}
                    sizes={w.wide ? "(max-width: 860px) 92vw, 1300px" : "(max-width: 860px) 90vw, 600px"}
                    quality={90}
                    style={w.crop ? { objectPosition: w.crop.position } : undefined}
                  />
                </motion.div>
              </AnimatePresence>
              <motion.div
                className="lightbox-info"
                key={`info-${w.n}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
              >
                <span className="eyebrow gold">
                  Work {w.n} · {w.kind}
                </span>
                <h3>{w.title}</h3>
                <p>
                  {w.blurb ??
                    "Bold layout, strong typography and color built for social media and print — designed to stop the scroll and get the message across at a glance."}
                </p>
                <div className="lightbox-nav">
                  <button
                    className="round-btn"
                    aria-label="Previous work"
                    onClick={() => setOpen((open - 1 + works.length) % works.length)}
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <button
                    className="round-btn"
                    aria-label="Next work"
                    onClick={() => setOpen((open + 1) % works.length)}
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
