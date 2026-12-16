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
                className={`rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  filter === f.id
                    ? "border-cyan/50 bg-cyan/10 text-cyan"
                    : "border-line text-white/45 hover:border-white/35 hover:text-white"
                }`}
              >
                {p.filters[f.key]}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((pr: Project) => (
              <motion.article
                layout
                key={pr.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-graphite/80 p-7 transition-colors duration-500 hover:border-cyan/30"
              >
                {/* hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan/0 blur-3xl transition-all duration-700 group-hover:bg-cyan/10" />

                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-fog">{pr.index}</span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-fog">
                    {pr.category === "web" ? "Web" : "Telegram"}
                  </span>
                </div>

                <h3 className="display mt-5 text-2xl text-white transition-colors duration-300 group-hover:text-cyan">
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
                  <span className="ml-auto font-mono text-[10px] text-fog">
                    {pr.year}
                  </span>
                </div>

                {/* links */}
                <div className="mt-4 flex gap-2">
                  {pr.demo && (
                    <a
                      href={pr.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan transition-colors duration-300 hover:bg-cyan hover:text-ink"
                    >
                      {p.visit} ↗
                    </a>
                  )}
                  {pr.source && (
                    <a
                      href={pr.source}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 hover:border-white/40 hover:text-white"
                    >
                      {p.viewCode} ↗
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
