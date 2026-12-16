"use client";

import Reveal from "./Reveal";
import { useLang } from "./Lang";

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono-label text-cyan">{a.label}</span>
            <span className="hairline w-24" />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <Reveal delay={100}>
              <h2 className="display text-[clamp(1.8rem,4vw,3.2rem)] leading-tight text-white">
                {a.title}
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ice/70 md:text-base">
                <p>{a.p1}</p>
                <p>
                  {a.p2.split("STEP IT Academy").map((part, i, arr) =>
                    i < arr.length - 1 ? (
                      <span key={i}>
                        {part}
                        <span className="text-white">STEP IT Academy</span>
                      </span>
                    ) : (
                      part
                    )
                  )}
                </p>
                <p>{a.p3}</p>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            <Reveal delay={150}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">{a.eduTitle}</div>
                <div className="display mt-3 text-lg text-white">
                  {a.eduName}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ice/60">
                  {a.eduText}{" "}
                  <span className="text-cyan">«Excellent»</span>.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  <span className="mono-label !text-cyan">{a.eduBadge}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">{a.clientsTitle}</div>
                <p className="mt-3 text-sm leading-relaxed text-ice/60">
                  {a.clientsText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">{a.placeTitle}</div>
                <div className="display mt-3 text-lg text-white">
                  {a.placeName}
                </div>
                <p className="mt-2 text-sm text-ice/60">{a.placeText}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
