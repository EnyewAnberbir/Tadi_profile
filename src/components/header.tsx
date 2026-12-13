"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, profile } from "../lib/data";
import { useLoaded } from "../lib/loaded";
import { ArrowUpRight } from "./icons";
import { Magnetic } from "./magnetic";
import { MobileMenu } from "./mobile-menu";
import { EASE } from "./reveal";
import { lockScroll, scrollToTarget } from "./smooth-scroll";

export function Header() {
  const loaded = useLoaded();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section that crosses the middle of the screen.
  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive(null);
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, []);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu release the scroll lock before moving.
    requestAnimationFrame(() => scrollToTarget(id));
  };

  const pill = hovered ?? active;

  return (
    <>
      <motion.header
        className={`header${scrolled && !open ? " scrolled" : ""}${open ? " menu-open" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={loaded ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
      >
        <div className="container">
          <a href="#top" className="logo" onClick={go("top")} aria-label={`${profile.name} — home`}>
            <span className="logo-mark">T</span>
            <span>
              TADI<small>•</small>GRAPHICS
            </span>
          </a>

          <nav className="nav" aria-label="Sections" onPointerLeave={() => setHovered(null)}>
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={go(n.id)}
                onPointerEnter={() => setHovered(n.id)}
                className={pill === n.id ? "active" : undefined}
                aria-current={active === n.id ? "true" : undefined}
              >
                {pill === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{n.label}</span>
              </a>
            ))}
          </nav>

          <Magnetic>
            <a href="#contact" className="btn btn-gold" onClick={go("contact")}>
              Let&apos;s talk <ArrowUpRight size={16} />
            </a>
          </Magnetic>

          <button
            className={`menu-btn${open ? " open" : ""}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <i />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu active={active} go={go} />}</AnimatePresence>
    </>
  );
}
