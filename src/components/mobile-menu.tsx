"use client";

import { motion, type Variants } from "motion/react";
import { contacts, nav } from "../lib/data";
import { ArrowUpRight, ContactIcon, Star } from "./icons";
import { EASE } from "./reveal";

const ORIGIN = "calc(100% - 3rem) 2.6rem";

const list: Variants = {
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
  hide: { transition: { staggerChildren: 0.04, staggerDirection: -1 } },
};

const row: Variants = {
  hidden: { y: "110%", rotate: 4 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease: EASE } },
  hide: { y: "-110%", transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } },
};

const line: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
  hide: { scaleX: 0, transition: { duration: 0.3 } },
};

type Props = {
  active: string | null;
  go: (id: string) => (e: React.MouseEvent) => void;
};

/** The full-screen phone menu: a moving gold gradient, drifting shapes and links that slide up from a mask. */
export function MobileMenu({ active, go }: Props) {
  return (
    <motion.div
      className="mobile-menu"
      initial={{ clipPath: `circle(0% at ${ORIGIN})` }}
      animate={{ clipPath: `circle(160% at ${ORIGIN})` }}
      exit={{ clipPath: `circle(0% at ${ORIGIN})`, transition: { duration: 0.7, delay: 0.25, ease: [0.76, 0, 0.24, 1] } }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      {/* Background life: drifting circles, a turning ring and a soft glow. */}
      <div className="mm-bg" aria-hidden>
        <motion.span
          className="mm-blob mm-blob-navy"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        />
        <motion.span
          className="mm-blob mm-blob-light"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, delay: 0.1, ease: EASE }}
        />
        <span className="mm-ring" />
        <span className="mm-ring mm-ring-2" />
        <motion.span
          className="mm-star"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 12, delay: 0.5 }}
        >
          <Star size={34} />
        </motion.span>
      </div>

      <motion.div
        className="mm-status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.25, duration: 0.6, ease: EASE }}
      >
        <i /> Available for freelance work
      </motion.div>

      <motion.nav className="mm-list" variants={list} initial="hidden" animate="show" exit="hide" aria-label="Sections">
        {nav.map((n, i) => (
          <div key={n.id} className={`mm-item${active === n.id ? " is-active" : ""}`}>
            <span className="mm-mask">
              <motion.a
                href={`#${n.id}`}
                onClick={go(n.id)}
                variants={row}
                whileTap={{ scale: 0.97 }}
                aria-label={n.label}
                aria-current={active === n.id ? "true" : undefined}
              >
                <em>0{i + 1}</em>
                <span className="mm-label" data-text={n.label}>
                  {n.label}
                </span>
                <span className="mm-arrow" aria-hidden>
                  <ArrowUpRight size={18} />
                </span>
              </motion.a>
            </span>
            <motion.i className="mm-line" variants={line} aria-hidden />
          </div>
        ))}
      </motion.nav>

      <motion.div
        className="mm-foot"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }}
        transition={{ delay: 0.7, duration: 0.7, ease: EASE }}
      >
        <span className="mm-foot-title">Let&apos;s create something great</span>
        <div className="mm-chips">
          {contacts.map((c) => (
            <a
              key={c.kind}
              className="mm-chip"
              href={c.href}
              target={c.kind === "phone" ? undefined : "_blank"}
              rel="noreferrer"
              aria-label={`${c.label} ${c.handle}`}
            >
              <ContactIcon kind={c.kind} size={18} /> {c.kind === "phone" ? c.handle : c.label}
            </a>
          ))}
        </div>
      </motion.div>

      <div className="mm-marquee" aria-hidden>
        <div>
          {[0, 1].map((k) => (
            <span key={k}>
              Graphic Design <Star size={12} /> Photography <Star size={12} /> Photo Editing <Star size={12} /> Visual
              Content <Star size={12} />{" "}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
