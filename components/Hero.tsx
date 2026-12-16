import Reveal from "./Reveal";
import { SITE } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden"
    >
      {/* ambient background */}
      <div className="bg-grid absolute inset-0" />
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
              {SITE.resumeNote}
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
            {SITE.age}-year-old professional full-stack developer from{" "}
            {SITE.location.split(", ")[1]}, building premium websites and
            automation that people actually use.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              View projects
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-3 text-sm text-white transition-colors duration-300 hover:border-cyan/50 hover:text-cyan"
            >
              Get in touch
            </a>
          </div>
        </Reveal>

        {/* stat chips */}
        <Reveal delay={400}>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {[
              ["6+", "Shipped projects"],
              ["Excellent", "STEP IT diploma"],
              ["100%", "Client satisfaction"],
            ].map(([v, l]) => (
              <div key={l} className="bg-graphite/90 px-5 py-4 backdrop-blur">
                <div className="display text-xl text-white md:text-2xl">{v}</div>
                <div className="mono-label mt-1 !text-[9px]">{l}</div>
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
