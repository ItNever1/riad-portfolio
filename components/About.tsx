import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="mono-label text-cyan">01 — About</span>
            <span className="hairline w-24" />
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <Reveal delay={100}>
              <h2 className="display text-[clamp(1.8rem,4vw,3.2rem)] leading-tight text-white">
                Young age, senior standards.
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-ice/70 md:text-base">
                <p>
                  I&apos;m Riad — a {`17`}-year-old full-stack developer from
                  Baku, Azerbaijan. I build premium websites, Telegram
                  automation and interactive 3D experiences — and I ship them
                  to production, not just to demos.
                </p>
                <p>
                  I graduated from{" "}
                  <span className="text-white">
                    STEP IT Academy with a diploma rated «Excellent»
                  </span>
                  , and I&apos;ve already worked with real customers on real
                  websites: gathering requirements, presenting iterations,
                  handling revisions and launching — the full cycle, with
                  people, not just with code.
                </p>
                <p>
                  My stack covers the whole journey: React and Next.js on the
                  front, Node.js and Telegram APIs on the back, Three.js and
                  shaders when a project needs to feel alive.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            <Reveal delay={150}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">Education</div>
                <div className="display mt-3 text-lg text-white">
                  STEP IT Academy
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ice/60">
                  Professional development track. Final diploma rated{" "}
                  <span className="text-cyan">«Excellent»</span>.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/5 px-3 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  <span className="mono-label !text-cyan">
                    Diploma with excellence
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">Working with clients</div>
                <p className="mt-3 text-sm leading-relaxed text-ice/60">
                  Real experience with site customers: briefs, communication,
                  deadlines and after-launch support. Fluent in Azerbaijani and
                  Russian, working English.
                </p>
              </div>
            </Reveal>

            <Reveal delay={350}>
              <div className="panel rounded-xl p-6">
                <div className="mono-label">Based in</div>
                <div className="display mt-3 text-lg text-white">
                  Baku, Azerbaijan 🇦🇿
                </div>
                <p className="mt-2 text-sm text-ice/60">
                  Remote-friendly — working with clients worldwide.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
