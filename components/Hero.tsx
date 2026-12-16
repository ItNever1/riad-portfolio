"use client";

import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import Spotlight from "./Spotlight";
import CountUp from "./CountUp";
import { useLang } from "./Lang";

export default function Hero() {
  const { t } = useLang();
  const locale = t.hero;

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* ambient background */}
      <div className="bg-grid absolute inset-0" />
      <Spotlight />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-electric/15 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[380px] w-[520px] rounded-full bg-cyan/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="mono-label !text-emerald-300/90">
              {locale.badge}
            </span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="display text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] text-white">
            RIAD
            <span className="block bg-gradient-to-r from-cyan via-electric to-cyan bg-clip-text text-transparent">
              FULL-STACK DEV
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ice/70 md:text-lg">
            {locale.subtitle}
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Magnetic>
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-medium text-ink transition-transform duration-300"
              >
                {/* shine sweep */}
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span className="relative">{locale.viewProjects}</span>
                <span className="relative transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-3.5 text-sm text-white transition-colors duration-300 hover:border-cyan/50 hover:text-cyan"
              >
                {locale.getInTouch}
              </a>
            </Magnetic>
          </div>
        </Reveal>

        {/* stat chips */}
        <Reveal delay={400}>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {locale.stats.map(([v, l], i) => (
              <div
                key={l}
                className="group bg-graphite/90 px-5 py-4 backdrop-blur transition-colors duration-500 hover:bg-graphite"
              >
                <CountUp
                  value={v}
                  className="display text-xl text-white transition-colors duration-500 group-hover:text-cyan md:text-2xl"
                />
                <div className="mono-label mt-1 !text-[9px]">{l}</div>
                <div className="mt-2 h-px w-0 bg-gradient-to-r from-cyan to-transparent transition-all duration-700 group-hover:w-full" />
                {i === 0 && <span className="sr-only">projects</span>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1.5">
          <div className="h-2 w-0.5 animate-bounce rounded-full bg-cyan" />
        </div>
      </div>
    </section>
  );
}
