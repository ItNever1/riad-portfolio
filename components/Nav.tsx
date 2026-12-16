"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { LangSwitch, useLang } from "./Lang";

const LINKS = [
  { key: "about", href: "#about" },
  { key: "projects", href: "#projects" },
  { key: "experience", href: "#experience" },
  { key: "contact", href: "#contact" },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const { t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // active section tracking
  useEffect(() => {
    const sections = LINKS.map((l) =>
      document.querySelector(l.href)
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 z-[80] h-px w-full origin-left bg-gradient-to-r from-electric to-cyan"
        style={{ scaleX: progress }}
      />
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
          scrolled
            ? "border-b border-line/60 bg-ink/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="relative grid h-8 w-8 place-items-center">
              <span className="absolute inset-0 rounded-full border border-white/25 transition-transform duration-700 group-hover:rotate-90" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(103,232,249,0.6)]" />
            </span>
            <span className="display text-sm tracking-[0.24em] text-white">
              RIAD<span className="text-cyan">.DEV</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`relative rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  active === l.href ? "text-ink" : "text-white/50 hover:text-white"
                }`}
              >
                {active === l.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  />
                )}
                <span className="relative">{t.nav[l.key]}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LangSwitch />
            <a
              href="#contact"
              className="group relative inline-flex items-center overflow-hidden rounded-full border border-white/20 px-4 py-1.5"
            >
              <span className="relative z-10 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-colors duration-300 group-hover:text-ink">
                {t.nav.hire}
              </span>
              <span className="absolute inset-0 translate-y-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
