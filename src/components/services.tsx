"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { approach, services, type Service } from "../lib/data";
import { Camera, Pen, Wand } from "./icons";
import { EASE, MaskLines, Reveal } from "./reveal";

const ICONS = { pen: Pen, camera: Camera, wand: Wand };

function ServiceCard({ s, i }: { s: Service; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(-400);
  const gy = useMotionValue(-400);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });
  const Icon = ICONS[s.icon];

  return (
    <motion.div
      style={{ perspective: 1000, height: "100%" }}
      initial={{ opacity: 0, y: 80, rotateX: -18 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay: i * 0.12, ease: EASE }}
    >
      <motion.div
        ref={ref}
        className="service-card"
        style={{ rotateX: srx, rotateY: sry }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * 10);
          rx.set((0.5 - py) * 10);
          gx.set(e.clientX - r.left);
          gy.set(e.clientY - r.top);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        <motion.span className="glow" style={{ left: gx, top: gy }} aria-hidden />
        <div className="service-top">
          <span className="service-icon">
            <Icon size={28} />
          </span>
          <span className="service-num" aria-hidden>
            0{i + 1}
          </span>
        </div>
        <h3>{s.title}</h3>
        <ul>
          {s.items.map((item, k) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.12 + k * 0.07, duration: 0.6, ease: EASE }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  const steps = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: steps, offset: ["start 0.8", "end 0.55"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal className="section-index">02 — What I do</Reveal>
            <MaskLines
              className="display section-title"
              lines={[<span key="s" className="outline">Services</span>]}
            />
          </div>
          <Reveal delay={0.2}>
            <p style={{ maxWidth: "24rem", color: "rgba(255,255,255,0.7)" }}>
              From a single social media poster to a full event shoot — design, photography and editing that make a
              message impossible to scroll past.
            </p>
          </Reveal>
        </div>

        <div className="service-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} s={s} i={i} />
          ))}
        </div>

        <div className="approach">
          <div>
            <Reveal className="section-index">How I work</Reveal>
            <MaskLines as="h3" className="display" lines={["Working", <span key="a" className="gold">approach</span>]} />
            <Reveal delay={0.2}>
              <p className="approach-quote">
                “I first understand the client&apos;s message and audience, then create a visual style that is clear,
                attractive and suitable for the intended platform.”
              </p>
            </Reveal>
          </div>

          <div className="steps" ref={steps}>
            <div className="steps-line" aria-hidden>
              <motion.i style={{ scaleY: fill }} />
            </div>
            {approach.map((a, i) => (
              <motion.div
                key={a.title}
                className="step"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
              >
                <motion.span
                  className="step-dot"
                  whileInView={{ backgroundColor: ["#111827", "#dba442", "#111827"], color: ["#dba442", "#111827", "#dba442"] }}
                  viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                  transition={{ duration: 1.2 }}
                >
                  0{i + 1}
                </motion.span>
                <div>
                  <h4>{a.title}</h4>
                  <p>{a.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
