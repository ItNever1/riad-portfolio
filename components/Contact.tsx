import Reveal from "./Reveal";
import { SITE } from "@/lib/site";

export default function Contact() {
  return (
    <section
      id="contact"
      className="grain relative overflow-hidden border-t border-line/60 px-6 py-32 md:py-44"
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/12 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="mono-label">04 — Contact</div>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="display mt-6 text-[clamp(2.4rem,7vw,5.5rem)] leading-[1.02] text-white">
            Let&apos;s build something
            <span className="bg-gradient-to-r from-cyan to-electric bg-clip-text text-transparent">
              {" "}
              worth shipping.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ice/60">
            Have a website, bot or idea in mind? Write me — I answer fast and
            deliver faster.
          </p>
        </Reveal>
        <Reveal delay={340}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE.telegram}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03]"
            >
              <TelegramIcon />
              Message on Telegram
            </a>
            <a
              href={SITE.email}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-3.5 text-sm text-white transition-colors duration-300 hover:border-cyan/50 hover:text-cyan"
            >
              <MailIcon />
              Email me
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-3.5 text-sm text-white transition-colors duration-300 hover:border-cyan/50 hover:text-cyan"
            >
              <GithubIcon />
              GitHub
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="relative z-10 mt-24 flex flex-col items-center justify-between gap-3 border-t border-line/60 pt-8 text-center md:flex-row md:text-left">
        <span className="mono-label">
          © 2026 {SITE.name} — {SITE.role}
        </span>
        <span className="mono-label">Baku · Azerbaijan 🇦🇿</span>
      </footer>
    </section>
  );
}

function TelegramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.9 4.6 18.9 19c-.2 1-0.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.2.2-.5.4-.9.4l.3-4.7L18.3 6c.4-.3-.1-.5-.6-.2L7.4 12.3l-4.5-1.4c-1-.3-1-1 .2-1.5l17-6.6c.8-.3 1.6.2 1.3 1.8z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.6.5.5 5.6.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C15.3 4.7 16.3 5 16.3 5c.6 1.6.2 2.8.1 3.1.7.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9C23.5 5.6 18.4.5 12 .5z" />
    </svg>
  );
}
