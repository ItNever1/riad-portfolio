"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { useLang } from "./Lang";
import { PROJECTS, type Project } from "@/lib/data";

const FILTERS = [
  { id: "all", key: "all" },
  { id: "web", key: "web" },
] as const;

type Filter = (typeof FILTERS)[number]["id"];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const { t, lang } = useLang();
  const p = t.projects;
  const list =
    filter === "all" ? PROJECTS : PROJECTS.filter((pr) => pr.category === filter);

  return (
    <section id="projects" className="relative px-6 py-28 md:py-36">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[420px] w-[420px] rounded-full bg-electric/8 blur-[130px]" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono-label text-cyan">{p.label}</span>
            <span className="hairline w-24" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="display mt-6 max-w-2xl text-[clamp(1.8rem,4vw,3.2rem)] leading-tight text-white">
            {p.title}
          </h2>
        </Reveal>

        {/* filters */}
        <Reveal delay={180}>
          <div className="mt-8 flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full border px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  filter === f.id
                    ? "border-cyan/50 text-cyan"
                    : "border-line text-white/45 hover:border-white/35 hover:text-white"
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-cyan/10"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                )}
                <span className="relative">{p.filters[f.key]}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((pr: Project) => (
              <motion.article
                layout
                key={pr.id}
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-graphite/80 transition-all duration-500 hover:-translate-y-2 hover:border-cyan/35 hover:shadow-[0_24px_60px_-20px_rgba(61,123,255,0.35)]"
              >
                {/* preview image */}
                <div className="relative h-52 overflow-hidden border-b border-line/60">
                  <img
                    src={pr.preview}
                    alt={pr.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-ink/60 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur">
                    {pr.category === "web" ? "Web" : "Telegram"}
                  </span>
                  <span className="display absolute bottom-3 left-4 text-sm text-white/90">
                    {pr.index} — {pr.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7 pt-5">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/0 blur-3xl transition-all duration-700 group-hover:bg-cyan/10" />

                  <h3 className="display text-2xl text-white transition-colors duration-300 group-hover:text-cyan">
                    {pr.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ice/45">
                    {pr.subtitle[lang]}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ice/65">
                    {pr.description[lang]}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {pr.highlights[lang].map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-white/[0.04] px-3 py-1 text-[11px] text-ice/70"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line/70 pt-5">
                    {pr.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] tracking-[0.12em] text-electric/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* links */}
                  <div className="mt-4 flex gap-2">
                    {pr.demo && (
                      <a
                        href={pr.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan/40 bg-cyan/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan transition-colors duration-300 hover:text-ink"
                      >
                        <span className="absolute inset-0 translate-y-full bg-cyan transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                        <span className="relative">{p.visit} ↗</span>
                      </a>
                    )}
                    {pr.source && (
                      <a
                        href={pr.source}
                        target="_blank"
                        rel="noreferrer"
                        className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-line px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 hover:border-white/40 hover:text-white"
                      >
                        <span className="relative">{p.viewCode} ↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
