import Reveal from "./Reveal";
import { TIMELINE, SKILLS } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-line/60 px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono-label text-cyan">03 — Experience</span>
            <span className="hairline w-24" />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="display mt-6 max-w-2xl text-[clamp(1.8rem,4vw,3.2rem)] leading-tight text-white">
            The road so far.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-16 md:grid-cols-[1.3fr_1fr]">
          {/* timeline */}
          <div className="relative">
            <div className="absolute bottom-4 left-[7px] top-2 w-px bg-gradient-to-b from-cyan/60 via-line to-transparent" />
            <div className="space-y-12">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.title} delay={i * 120}>
                  <div className="relative pl-10">
                    <span className="absolute left-0 top-1.5 grid h-[15px] w-[15px] place-items-center">
                      <span className="h-[9px] w-[9px] rounded-full bg-cyan shadow-[0_0_10px_2px_rgba(103,232,249,0.5)]" />
                    </span>
                    <div className="mono-label">{t.period}</div>
                    <h3 className="display mt-2 text-xl text-white">
                      {t.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-ice/65">
                      {t.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* skills */}
          <div className="space-y-8">
            {(
              [
                ["Frontend", SKILLS.frontend],
                ["Backend", SKILLS.backend],
                ["Tools & workflow", SKILLS.tools],
              ] as const
            ).map(([title, skills], gi) => (
              <Reveal key={title} delay={gi * 120}>
                <div>
                  <div className="mono-label">{title}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5 text-xs text-ice/80 transition-colors duration-300 hover:border-cyan/40 hover:text-cyan"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
