"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { brands, clients, type Brand } from "../lib/data";
import { ArrowUpRight } from "./icons";
import { Magnetic } from "./magnetic";
import { Marquee } from "./marquee";
import { EASE, MaskLines, Reveal } from "./reveal";
import { scrollToTarget } from "./smooth-scroll";

/** A logo on a white plate that tilts toward the pointer, with a glare that follows it. */
function BrandCard({ b, i }: { b: Brand; i: number }) {
  const spring = { stiffness: 220, damping: 22 };
  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);

  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set((0.5 - py) * 10);
    e.currentTarget.style.setProperty("--gx", `${px * 100}%`);
    e.currentTarget.style.setProperty("--gy", `${py * 100}%`);
  };
  const leave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      className={`brand-card${b.mark ? " has-mark" : ""}`}
      style={{ rotateX: rx, rotateY: ry, ["--brand" as string]: b.palette[0].hex }}
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 80, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.1, delay: i * 0.12, ease: EASE }}
      data-cursor={b.mark ? "Mark" : undefined}
    >
      <div className="brand-plate">
        <span className="brand-chip">{b.sector}</span>
        <div className="brand-logo">
          <Image src={b.logo} alt={`${b.name} logo`} sizes="(max-width: 860px) 80vw, 420px" quality={90} />
        </div>
        {b.mark && (
          <div className="brand-logo brand-mark" aria-hidden>
            <Image src={b.mark} alt="" sizes="(max-width: 860px) 60vw, 300px" quality={90} />
          </div>
        )}
        <span className="brand-glare" aria-hidden />
      </div>

      <div className="brand-body">
        <div className="brand-title">
          <h3>{b.name}</h3>
          <span>{b.idea}</span>
        </div>
        <p className="brand-tagline">“{b.tagline}”</p>
        <ul className="brand-palette" aria-label="Brand colors">
          {b.palette.map((p) => (
            <li key={p.hex}>
              <i style={{ background: p.hex }} />
              <span>
                <strong>{p.hex}</strong>
                <small>{p.name}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Brands() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const ringY = useTransform(scrollYProgress, [0, 1], [-80, 120]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section id="brands" ref={ref} className="brands section">
      <motion.div className="blob blob-ring brands-ring" style={{ y: ringY, rotate: ringRotate }} aria-hidden />

      <div className="container">
        <div className="section-head">
          <div>
            <Reveal className="section-index">04 — Brand identity</Reveal>
            <MaskLines
              className="display section-title"
              lines={[<span key="l" className="outline">Logos</span>, <span key="d" className="gold">&amp; identity</span>]}
            />
          </div>
          <Reveal delay={0.2}>
            <p className="brands-lead">
              A logo is the first thing people remember. Each mark starts from the brand&apos;s story and ends as a
              complete system: symbol, wordmark, colors and the places it will live.
            </p>
          </Reveal>
        </div>

        <div className="brand-grid">
          {brands.map((b, i) => (
            <BrandCard key={b.name} b={b} i={i} />
          ))}

          <motion.div
            className="brand-cta"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, delay: brands.length * 0.12, ease: EASE }}
          >
            <span className="eyebrow gold">Your brand</span>
            <h3>
              Needs a mark
              <br />
              that <span className="gold">lasts?</span>
            </h3>
            <p>Logo, colors, business cards, signage and social kits, designed together.</p>
            <Magnetic>
              <a
                href="#contact"
                className="btn btn-gold"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("contact");
                }}
              >
                Design my logo <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <div className="brands-clients">
        <Reveal className="container eyebrow brands-clients-label">Brands &amp; clients I&apos;ve designed for</Reveal>
        <Marquee words={clients} speed={2} className="clients" />
      </div>
    </section>
  );
}
