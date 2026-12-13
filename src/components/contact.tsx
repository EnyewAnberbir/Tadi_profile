"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { profile } from "../lib/data";
import { ArrowUp, ArrowUpRight, Telegram, WhatsApp } from "./icons";
import { EASE, MaskLines, Reveal } from "./reveal";
import { scrollToTarget } from "./smooth-scroll";

function track(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [toast, setToast] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const goldY = useTransform(scrollYProgress, [0, 1], [-120, 40]);
  const slateY = useTransform(scrollYProgress, [0, 1], [160, 0]);
  const bigX = useTransform(scrollYProgress, [0.4, 1], ["12%", "0%"]);

  const copyWhatsApp = async () => {
    try {
      await navigator.clipboard.writeText(`@${profile.whatsapp}`);
    } catch {
      /* clipboard can be blocked; the handle is on screen anyway */
    }
    setToast(true);
    setTimeout(() => setToast(false), 2200);
  };

  return (
    <section id="contact" ref={ref} className="contact">
      <motion.div className="blob blob-gold" style={{ y: goldY }} aria-hidden />
      <motion.div className="blob blob-slate" style={{ y: slateY }} aria-hidden />

      <div className="container">
        <Reveal className="eyebrow gold contact-eyebrow">04 — Thank you</Reveal>
        <MaskLines className="display" lines={["Let's create", <span key="s" className="gold">something great</span>]} />

        <Reveal delay={0.25}>
          <p className="contact-services">
            Graphic Design<i>•</i>Photography<i>•</i>Photo Editing
          </p>
          <p className="contact-avail">
            Available for freelance projects, business promotions, event graphics, social media content and photography
            assignments.
          </p>
        </Reveal>

        <div className="contact-cards">
          <motion.a
            href={`https://t.me/${profile.telegram}`}
            target="_blank"
            rel="noreferrer"
            className="contact-card"
            onPointerMove={track}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <span className="ic">
              <Telegram size={24} />
            </span>
            <span>
              <small>Telegram</small>
              <strong>@{profile.telegram}</strong>
            </span>
            <span className="go">
              Message <ArrowUpRight size={14} />
            </span>
          </motion.a>

          <motion.button
            type="button"
            className="contact-card"
            onPointerMove={track}
            onClick={copyWhatsApp}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            aria-label={`WhatsApp @${profile.whatsapp} — copy handle`}
          >
            <span className="ic">
              <WhatsApp size={24} />
            </span>
            <span style={{ textAlign: "left" }}>
              <small>WhatsApp</small>
              <strong>@{profile.whatsapp}</strong>
            </span>
            <span className="go">Copy</span>
          </motion.button>
        </div>

        <Reveal delay={0.2}>
          <p className="contact-meta gold">3+ Years Experience • Pharmacy Level 4 Diploma</p>
        </Reveal>
      </div>

      <footer className="footer">
        <motion.div className="footer-big" style={{ x: bigX }} aria-hidden>
          Tadiwos
        </motion.div>
        <div className="container footer-row">
          <span>Tadiwos • Creative Portfolio</span>
          <span>Thank you</span>
          <a
            href="#top"
            className="to-top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
          >
            Back to top
            <span>
              <ArrowUp size={16} />
            </span>
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 30, x: "-50%" }}
          >
            WhatsApp handle @{profile.whatsapp} copied
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
