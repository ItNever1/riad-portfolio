import type { Lang } from "./i18n";

export type Project = {
  id: string;
  preview: string;
  index: string;
  title: string;
  year: string;
  category: "web";
  stack: string[];
  highlights: Record<Lang, string[]>;
  subtitle: Record<Lang, string>;
  description: Record<Lang, string>;
  /** live demo / source links (optional) */
  demo?: string;
  source?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "winston-rp-site",
    preview: "/previews/winston.jpg",
    index: "01",
    title: "Winston Role Play",
    year: "2026",
    category: "web",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind v4", "Framer Motion"],
    subtitle: {
      az: "Rəsmi sayt — GTA V RP layihəsi",
      en: "Official website — GTA V RP project",
      ru: "Официальный сайт — GTA V RP проект",
    },
    description: {
      az: "GTA V rol oyunu layihəsi üçün premium tünd sayt: glassmorphism, interaktiv hissəcik fonu, lightbox qalereyası ilə yeniliklər, canlı server monitorinqi, audio bələdçi və tam mobil uyğunluq.",
      en: "Premium dark-themed website for a GTA V roleplay project: glassmorphism, interactive particle background, update gallery with lightbox, live server monitoring, audio guide and full mobile responsiveness.",
      ru: "Премиальный тёмный сайт для GTA V RP-проекта: glassmorphism, интерактивные частицы на фоне, галерея обновлений с lightbox, живой мониторинг серверов, аудиогид и полная адаптивность.",
    },
    highlights: {
      az: ["Qalereya + lightbox", "Server monitorinqi", "Glassmorphism UI"],
      en: ["Gallery + lightbox", "Server monitoring", "Glassmorphism UI"],
      ru: ["Галерея + lightbox", "Мониторинг серверов", "Glassmorphism UI"],
    },
    source: "https://github.com/ItNever1/winston-rp-site",
  },
  {
    id: "winston-rp-forum",
    preview: "/previews/forum.jpg",
    index: "02",
    title: "Winston RP Forum",
    year: "2026",
    category: "web",
    stack: ["React 19", "TypeScript", "Vite", "Hash Routing"],
    subtitle: {
      az: "RP layihəsi üçün icma forumu",
      en: "Community forum for the RP project",
      ru: "Форум сообщества для RP-проекта",
    },
    description: {
      az: "Əsas saytın brend üslubunda tam icma forumu: 8 bölmə, mövzular, cavablar və bəyənmələr, axtarış və çeşidləmə, iştirakçı profilləri və canlı statistika — əlavə asılılıqlar olmadan.",
      en: "A full community forum in the brand style of the main site: 8 sections, topics, replies and likes, search and sorting, member profiles and live statistics — with hash routing and zero extra dependencies.",
      ru: "Полноценный форум в фирменном стиле основного сайта: 8 разделов, темы, ответы и лайки, поиск и сортировка, профили участников и живая статистика — без лишних зависимостей.",
    },
    highlights: {
      az: ["8 forum bölməsi", "Profillər & reputasiya", "Sıfır asılılıq"],
      en: ["8 forum sections", "Profiles & reputation", "Zero-dep routing"],
      ru: ["8 разделов форума", "Профили и репутация", "Без лишних зависимостей"],
    },
    source: "https://github.com/ItNever1/winston-rp-forum",
  },
  {
    id: "nexus",
    preview: "/previews/nexus.jpg",
    index: "03",
    title: "NEXUS — Digital Universe",
    year: "2026",
    category: "web",
    stack: ["Next.js 15", "Three.js / R3F", "GLSL", "GSAP", "Lenis"],
    subtitle: {
      az: "Kinematik 3D təcrübə saytı",
      en: "Cinematic 3D experience site",
      ru: "Кинематографичный 3D-сайт",
    },
    description: {
      az: "Awwwards üslubunda futuristik sayt: xüsusi GLSL şeiderləri ilə deformasiya olunan 3D artefakt, hərəkət edən impulslarla neyron şəbəkəsi, draq ilə fırlanan giroskopik reaktor, telemetriya paneli, fərdi kursor və hamar scroll.",
      en: "An Awwwards-style futuristic site: a custom GLSL-displaced 3D artifact, neural network with travelling pulses, gyroscopic reactor with drag rotation, telemetry dashboard, custom cursor and smooth scroll.",
      ru: "Футуристичный сайт уровня Awwwards: 3D-артефакт на кастомных GLSL-шейдерах, нейросеть с бегущими импульсами, гироскопический реактор с drag-вращением, дашборд телеметрии, кастомный курсор и плавный скролл.",
    },
    highlights: {
      az: ["Fərdi GLSL şeiderlər", "WebGL səhnələri", "Scroll xoreoqrafiyası"],
      en: ["Custom GLSL shaders", "WebGL scenes", "Scroll choreography"],
      ru: ["Кастомные GLSL-шейдеры", "WebGL-сцены", "Скролл-хореография"],
    },
    source: "https://github.com/ItNever1/nexus-digital-universe",
  },
  {
    id: "nova-estates",
    preview: "/previews/nova.jpg",
    index: "04",
    title: "NOVA Estates",
    year: "2026",
    category: "web",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4"],
    subtitle: {
      az: "Premium daşınmaz əmlak saytı — Bakı",
      en: "Premium real estate website — Baku",
      ru: "Сайт премиальной недвижимости — Баку",
    },
    description: {
      az: "Bakının premium daşınmaz əmlak agentliyi üçün sayt: vitrina — qiymət, m² və otaq sayı ilə rezidensiyalar, rayonlardırma bölmə, agentliyin üstünlükləri və baxış sifarişi forması. Obsidian + qızıl arxitektura estetikası.",
      en: "Website for a premium Baku real estate agency: residence showcase with prices, areas and rooms, district-by-district explorer, agency advantages and a private viewing request form. Obsidian + gold architectural aesthetic.",
      ru: "Сайт премиального агентства недвижимости Баку: витрина резиденций с ценами и метражами, обзор районов, преимущества агентства и форма заказа просмотра. Архитектурная эстетика obsidian + золото.",
    },
    highlights: {
      az: ["Əmlak vitrinası", "Rayon kəşfi", "Görüş forması"],
      en: ["Property showcase", "District explorer", "Viewing request form"],
      ru: ["Витрина резиденций", "Обзор районов", "Форма просмотра"],
    },
    demo: "https://nova-estates.vercel.app",
    source: "https://github.com/ItNever1/nova-estates",
  },
  {
    id: "kohi-coffee",
    preview: "/previews/kohi.jpg",
    index: "05",
    title: "KOHI Coffee",
    year: "2026",
    category: "web",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4"],
    subtitle: {
      az: "Spesialti kofe evi saytı — Bakı",
      en: "Specialty coffee house website — Baku",
      ru: "Сайт кофейни спешелти-кофе — Баку",
    },
    description: {
      az: "Bakıdaki spesialti kofe evi üçün sayt: espresso barı və müəllif içkiləri menyusu (₼), dad notları olan qəhvə dənələri kartları, hekayə bölməsi, ünvan və iş saatları. İli espresso estetikası və buxar animasiyası.",
      en: "Website for a Baku specialty coffee house: espresso bar and signature drinks menu (in ₼), coffee bean cards with tasting notes, story section, address and opening hours. Warm espresso aesthetic with steam animation.",
      ru: "Сайт бакинской кофейни: меню эспрессо-бара и авторских напитков (₼), карточки зерна с нотками вкуса, история, адрес и часы работы. Тёплая эспрессо-эстетика с анимацией пара.",
    },
    highlights: {
      az: ["Menyu (₼)", "Qəhvə dənələri", "Buxar animasiyası"],
      en: ["Menu in ₼", "Bean tasting cards", "Steam animation"],
      ru: ["Меню в ₼", "Карточки зерна", "Анимация пара"],
    },
    demo: "https://kohi-coffee.vercel.app",
    source: "https://github.com/ItNever1/kohi-coffee",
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
