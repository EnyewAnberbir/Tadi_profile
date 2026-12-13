"use client";

import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile, skills, works } from "../lib/data";
import { ArrowUpRight, Cap } from "./icons";
import { EASE, MaskLines, Reveal } from "./reveal";

type Tok = { t: string; b?: boolean; m?: boolean };

// The PDF's About text, with its bold phrases kept bold and two key ideas highlighted.
const LEAD: Tok[] = [
  ...split("I am a creative"),
  ...split("Graphic Designer and Photographer", { b: true }),
  ...split("with more than"),
  ...split("3 years of practical experience.", { b: true }),
  ...split("I create visual content for businesses, organizations, events and personal brands, with a focus on"),
  ...split("clean composition, strong typography, color", { m: true }),
  ...split("and"),
  ...split("professional image editing.", { m: true }),
];

function split(s: string, f: Omit<Tok, "t"> = {}): Tok[] {
  return s.split(" ").map((t) => ({ t, ...f }));
}

function Word({ tok, range, progress }: { tok: Tok; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  const inner = tok.b ? <strong>{tok.t}</strong> : tok.m ? <mark>{tok.t}</mark> : tok.t;
  return (
    <motion.span className="word" style={{ opacity, y }}>
      {inner}
    </motion.span>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <b ref={ref}>
      {n}
      <em>{suffix}</em>
    </b>
  );
}

export function About() {
  const lead = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: lead, offset: ["start 0.85", "end 0.5"] });

  return (
    <section id="about" className="light section">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal className="section-index">01 — Who I am</Reveal>
            <MaskLines className="display section-title" lines={["About me"]} />
          </div>
          <Reveal delay={0.2}>
            <p className="muted" style={{ maxWidth: "22rem" }}>
              Graphic design, photography and photo editing — one creative eye from the first sketch to the final
              frame.
            </p>
          </Reveal>
        </div>

        <div className="about-grid">
          <div>
            <p className="about-lead" ref={lead}>
              {LEAD.map((tok, i) => {
                const start = i / LEAD.length;
                return (
                  <Word key={i} tok={tok} progress={scrollYProgress} range={[start, start + 1 / LEAD.length + 0.04]} />
                );
              })}
            </p>

            <div className="stats">
              <Reveal className="stat" delay={0}>
                <Counter to={profile.years} suffix="+" />
                <span>Years experience</span>
              </Reveal>
              <Reveal className="stat" delay={0.1}>
                <Counter to={skills.length} />
                <span>Core skills</span>
              </Reveal>
              <Reveal className="stat" delay={0.2}>
                <Counter to={works.length} />
                <span>Featured works</span>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15}>
            <motion.div
              className="edu-card"
              whileHover={{ y: -8, rotate: -1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            >
              <div className="edu-icon">
                <Cap size={26} />
              </div>
              <span className="eyebrow gold">Education</span>
              <h3>Pharmacy — Level 4 Diploma</h3>
              <p>
                My pharmacy education has developed my attention to detail, accuracy, responsibility and professional
                communication — skills that I also apply to creative work.
              </p>
              <div className="edu-traits">
                {["Attention to detail", "Accuracy", "Responsibility", "Communication"].map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </Reveal>
        </div>

        <div className="skills">
          <Reveal>
            <h3 className="eyebrow gold" style={{ fontSize: "0.85rem" }}>
              Core skills
            </h3>
          </Reveal>
          <div role="list">
            {skills.map((s, i) => (
              <motion.div
                role="listitem"
                key={s.name}
                className="skill-row"
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
              >
                <span className="skill-n">0{i + 1}</span>
                <span className="skill-name">{s.name}</span>
                <span className="skill-detail">{s.detail}</span>
                <span className="skill-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
