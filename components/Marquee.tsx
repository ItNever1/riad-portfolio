import Reveal from "./Reveal";

const ITEMS = [
  "React 19",
  "Next.js 15",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Three.js",
  "Telegram Bots",
  "GSAP",
  "Framer Motion",
  "GLSL",
  "Vite",
  "Git",
];

export default function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-line/60 bg-graphite/60 py-4">
      <div className="marquee-track flex w-max items-center gap-10">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-white/35"
          >
            {t}
            <span className="text-cyan/50">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
