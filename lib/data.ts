export type Project = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  category: "web" | "bot";
  highlights: string[];
  year: string;
};

export const PROJECTS: Project[] = [
  {
    id: "winston-rp-site",
    index: "01",
    title: "Winston Role Play",
    subtitle: "Official website — GTA V RP project",
    description:
      "Premium dark-themed website for a GTA V roleplay project: glassmorphism, interactive particle background, update gallery with lightbox, live server monitoring, audio guide and full mobile responsiveness.",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Framer Motion"],
    category: "web",
    highlights: ["Gallery + lightbox", "Server monitoring", "Glassmorphism UI"],
    year: "2026",
  },
  {
    id: "winston-rp-forum",
    index: "02",
    title: "Winston RP Forum",
    subtitle: "Community forum for the RP project",
    description:
      "A full community forum in the brand style of the main site: 8 sections, topics, replies and likes, search and sorting, member profiles and live statistics — with hash routing and zero extra dependencies.",
    stack: ["React 19", "TypeScript", "Vite", "Hash Routing"],
    category: "web",
    highlights: ["8 forum sections", "Profiles & reputation", "Zero-dep routing"],
    year: "2026",
  },
  {
    id: "nexus",
    index: "03",
    title: "NEXUS — Digital Universe",
    subtitle: "Cinematic 3D experience site",
    description:
      "An Awwwards-style futuristic site: a custom GLSL-displaced 3D artifact, neural network with travelling pulses, gyroscopic reactor with drag rotation, telemetry dashboard, custom cursor and smooth scroll.",
    stack: ["Next.js 15", "Three.js / R3F", "GLSL", "GSAP", "Lenis"],
    category: "web",
    highlights: ["Custom GLSL shaders", "WebGL scenes", "Scroll choreography"],
    year: "2026",
  },
  {
    id: "anketa-bot",
    index: "04",
    title: "Anketa Bot",
    subtitle: "Application bot for a support team",
    description:
      "Telegram application bot for the support team of the «Сумерки слёз» project: structured user applications, validation and a clean admin flow for processing requests.",
    stack: ["Node.js", "TypeScript", "Telegram API"],
    category: "bot",
    highlights: ["Form validation", "Admin flow", "In production"],
    year: "2026",
  },
  {
    id: "sumerki-bot",
    index: "05",
    title: "Sumерki Slez Support",
    subtitle: "Anonymous support bot (Livegram alternative)",
    description:
      "Anonymous feedback bot built on Telegram forum topics: user questions become topics in a private group, admins reply straight back to the user — a full Livegram alternative on pure Telegram API.",
    stack: ["Node.js", "TypeScript", "Telegram Topics"],
    category: "bot",
    highlights: ["Anonymous dialogues", "Topic-based inbox", "In production"],
    year: "2026",
  },
  {
    id: "support-bot",
    index: "06",
    title: "Support Bot",
    subtitle: "Reply-to based support system",
    description:
      "A Livegram-style anonymous support bot: user messages land in a plain group, admins answer via reply-to and the answer is delivered back to the user automatically.",
    stack: ["Node.js", "TypeScript", "Telegram API"],
    category: "bot",
    highlights: ["Reply-to routing", "Zero friction UX", "In production"],
    year: "2026",
  },
];

export const SKILLS = {
  frontend: [
    "React 19",
    "Next.js 15",
    "TypeScript",
    "Tailwind CSS v4",
    "Framer Motion",
    "Three.js / R3F",
    "GSAP / Lenis",
    "Vite",
  ],
  backend: [
    "Node.js",
    "Telegram Bot API",
    "REST APIs",
    "Bot architecture",
    "Auth & sessions",
    "Data modeling",
  ],
  tools: ["Git & GitHub", "Vercel", "Figma to code", "Responsive design", "Performance tuning", "i18n"],
};

export const TIMELINE = [
  {
    period: "2026 — now",
    title: "Freelance Full-Stack Developer",
    text: "Building premium websites and Telegram automation for real clients — from design hand-off to production deployment. Worked directly with site customers: requirements, revisions, launch.",
  },
  {
    period: "Graduated",
    title: "STEP IT Academy — Diploma with Excellence",
    text: "Completed professional programming track at STEP IT Academy. Final qualification rated «Excellent» — full-stack web development, algorithms, databases and OOP.",
  },
  {
    period: "Started early",
    title: "Self-driven developer since school",
    text: "Started building real projects as a teenager: shipped multiple production systems for RP game communities before turning 18.",
  },
];
