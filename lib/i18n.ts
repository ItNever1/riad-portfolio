export type Lang = "az" | "en" | "ru";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "az", label: "AZ" },
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
];

export const DICT = {
  az: {
    nav: {
      about: "Haqqımda",
      projects: "Layihələr",
      experience: "Təcrübə",
      contact: "Əlaqə",
      hire: "Məni işə götür",
    },
    hero: {
      badge: "Freelans və tam ştat üçün əlçatandır",
      subtitle:
        "17 yaşlı peşəkar full-stack developer Bakıdan — insanların həqiqətən istifadə etdiyi premium saytlar və avtomatlaşdırma qururam.",
      viewProjects: "Layihələrə bax",
      getInTouch: "Əlaqə saxla",
      stats: [
        ["6+", "Tamamlanmış layihə"],
        ["Excellent", "STEP IT diplomu"],
        ["100%", "Məmnun müştəri"],
      ],
    },
    about: {
      label: "01 — Haqqımda",
      title: "Gənc yaş — peşəkar standartlar.",
      p1: "Mən Riad — Bakıdan 17 yaşlı full-stack developer. Premium veb-saytlar, Telegram avtomatlaşdırması və interaktiv 3D təcrübələr qururam — və onları nümayişə yox, istifadəyə verirəm.",
      p2: "STEP IT Akademiyasını «Excellent» reytinqi ilə bitirmişəm və real sifarişçilərlə real saytlar üzərində işləmişəm: tələblərin toplanması, iterasiyaların təqdimatı, düzəlişlər və buraxılış — kodla yox, insanlarla tam tsikl.",
      p3: "Steykim bütün yolu əhatə edir: ön tərəfdə React və Next.js, arxa tərəfdə Node.js və Telegram API, layihə «canlı» hiss etməli olanda isə Three.js və şeiderlər.",
      eduTitle: "Təhsil",
      eduName: "STEP IT Akademiyası",
      eduText: "Peşəkar tərtibat üzrə kurs. Yekun diplom reytinqi",
      eduBadge: "Fərqlənmə diplomu",
      clientsTitle: "Müştərilərlə iş",
      clientsText:
        "Sayt sifarişçiləri ilə real təcrübə: briflər, ünsiyyət, son tarixlər və buraxılışdan sonrakı dəstək. Azərbaycan və rus dillərində sərbəst, işçi ingilis dili.",
      placeTitle: "Mənbur yer",
      placeName: "Bakı, Azərbaycan 🇦🇿",
      placeText: "Uzaqdan işləməyə açıqam — dünyanın hər yerindən müştərilərlə.",
    },
    projects: {
      label: "02 — Layihələr",
      title: "Seçilmiş işlər — istifadəyə verilib.",
      filters: { all: "Hamısı", web: "Veb" },
      viewCode: "Koda bax",
      visit: "Sayta bax",
    },
    experience: {
      label: "03 — Təcrübə",
      title: "İndiyə qədərki yol.",
      skills: ["Frontend", "Backend", "Alətlər və iş axını"],
      items: [
        {
          period: "2026 — indi",
          title: "Freelans Full-Stack Developer",
          text: "Real müştərilər üçün premium saytlar və Telegram avtomatlaşdırması — dizayndan istifadəyə verilməyə qədər. Sayt sifarişçiləri ilə birbaşa işləmişəm: tələblər, düzəlişlər, buraxılış.",
        },
        {
          period: "Bitirib",
          title: "STEP IT Akademiyası — Fərqlənmə diplomu",
          text: "STEP IT Akademiyasında peşəkar proqramlaşdırma kursu. Yekun kvalifikasiya «Excellent» reytinqi ilə — full-stack veb tərtibat, alqoritmlər, bazalar və OOP.",
        },
        {
          period: "Erkən başlayıb",
          title: "Məktəb illərindən developer",
          text: "Yeniyetmə yaşlarında real layihələr qurmağa başlamışam: 18 yaşını doldurmadan RP oyun icmaları üçün bir neçə production sistemi buraxmışam.",
        },
      ],
    },
    contact: {
      label: "04 — Əlaqə",
      title: "Gəlin, dəyərli bir şey quraq.",
      subtitle:
        "Sayt, bot və ya ideyanız var mı? Yazın — tez cavab verirəm, daha tez çatdırıram.",
      telegram: "Telegramda yaz",
      email: "E-poçt yaz",
      github: "GitHub",
      footer: `© 2026 Riad — Full-Stack Developer`,
      location: "Bakı · Azərbaycan 🇦🇿",
    },
  },

  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      hire: "Hire me",
    },
    hero: {
      badge: "Available for freelance & full-time",
      subtitle:
        "17-year-old professional full-stack developer from Azerbaijan, building premium websites and automation that people actually use.",
      viewProjects: "View projects",
      getInTouch: "Get in touch",
      stats: [
        ["6+", "Shipped projects"],
        ["Excellent", "STEP IT diploma"],
        ["100%", "Client satisfaction"],
      ],
    },
    about: {
      label: "01 — About",
      title: "Young age, senior standards.",
      p1: "I'm Riad — a 17-year-old full-stack developer from Baku, Azerbaijan. I build premium websites, Telegram automation and interactive 3D experiences — and I ship them to production, not just to demos.",
      p2: "I graduated from STEP IT Academy with a diploma rated «Excellent», and I've already worked with real customers on real websites: gathering requirements, presenting iterations, handling revisions and launching — the full cycle, with people, not just with code.",
      p3: "My stack covers the whole journey: React and Next.js on the front, Node.js and Telegram APIs on the back, Three.js and shaders when a project needs to feel alive.",
      eduTitle: "Education",
      eduName: "STEP IT Academy",
      eduText: "Professional development track. Final diploma rated",
      eduBadge: "Diploma with excellence",
      clientsTitle: "Working with clients",
      clientsText:
        "Real experience with site customers: briefs, communication, deadlines and after-launch support. Fluent in Azerbaijani and Russian, working English.",
      placeTitle: "Based in",
      placeName: "Baku, Azerbaijan 🇦🇿",
      placeText: "Remote-friendly — working with clients worldwide.",
    },
    projects: {
      label: "02 — Projects",
      title: "Selected work, shipped to production.",
      filters: { all: "All", web: "Web" },
      viewCode: "View code",
      visit: "Visit site",
    },
    experience: {
      label: "03 — Experience",
      title: "The road so far.",
      skills: ["Frontend", "Backend", "Tools & workflow"],
      items: [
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
      ],
    },
    contact: {
      label: "04 — Contact",
      title: "Let's build something worth shipping.",
      subtitle:
        "Have a website, bot or idea in mind? Write me — I answer fast and deliver faster.",
      telegram: "Message on Telegram",
      email: "Email me",
      github: "GitHub",
      footer: `© 2026 Riad — Full-Stack Developer`,
      location: "Baku · Azerbaijan 🇦🇿",
    },
  },

  ru: {
    nav: {
      about: "Обо мне",
      projects: "Проекты",
      experience: "Опыт",
      contact: "Контакты",
      hire: "Пригласить",
    },
    hero: {
      badge: "Открыт к фрилансу и полной занятости",
      subtitle:
        "17-летний профессиональный full-stack разработчик из Азербайджана — создаю премиальные сайты и автоматизацию, которыми люди реально пользуются.",
      viewProjects: "Смотреть проекты",
      getInTouch: "Связаться",
      stats: [
        ["6+", "Сданных проектов"],
        ["Excellent", "Диплом STEP IT"],
        ["100%", "Довольных клиентов"],
      ],
    },
    about: {
      label: "01 — Обо мне",
      title: "Молодой возраст — взрослые стандарты.",
      p1: "Я Риад — 17-летний full-stack разработчик из Баку. Создаю премиальные сайты, Telegram-автоматизацию и интерактивные 3D-проекты — и довожу их до продакшена, а не до демо.",
      p2: "Выпускник STEP IT Academy с дипломом «Excellent». Уже работал с реальными заказчиками сайтов: сбор требований, презентация итераций, правки и запуск — полный цикл работы с людьми, а не только с кодом.",
      p3: "Мой стек закрывает весь путь: React и Next.js на фронте, Node.js и Telegram API на бэке, Three.js и шейдеры — когда проект должен ощущаться живым.",
      eduTitle: "Образование",
      eduName: "STEP IT Academy",
      eduText: "Профессиональная программа разработки. Итоговый диплом с оценкой",
      eduBadge: "Диплом с отличием",
      clientsTitle: "Работа с клиентами",
      clientsText:
        "Реальный опыт с заказчиками сайтов: брифы, коммуникация, дедлайны и поддержка после запуска. Свободно говорю на азербайджанском и русском, рабочий английский.",
      placeTitle: "Локация",
      placeName: "Баку, Азербайджан 🇦🇿",
      placeText: "Удалённая работа — с клиентами по всему миру.",
    },
    projects: {
      label: "02 — Проекты",
      title: "Избранные работы — в продакшене.",
      filters: { all: "Все", web: "Веб" },
      viewCode: "Исходный код",
      visit: "Открыть сайт",
    },
    experience: {
      label: "03 — Опыт",
      title: "Путь на данный момент.",
      skills: ["Frontend", "Backend", "Инструменты и процесс"],
      items: [
        {
          period: "2026 — сейчас",
          title: "Фриланс Full-Stack разработчик",
          text: "Премиальные сайты и Telegram-автоматизация для реальных клиентов — от дизайна до продакшена. Работал напрямую с заказчиками сайтов: требования, правки, запуск.",
        },
        {
          period: "Выпускник",
          title: "STEP IT Academy — диплом с отличием",
          text: "Профессиональная программа разработки в STEP IT Academy. Итоговая квалификация — «Excellent»: full-stack веб-разработка, алгоритмы, базы данных и ООП.",
        },
        {
          period: "Начал рано",
          title: "Разработчик со школьной скамьи",
          text: "Начал собирать реальные проекты подростком: до 18 лет выпустил несколько production-систем для RP-игровых сообществ.",
        },
      ],
    },
    contact: {
      label: "04 — Контакты",
      title: "Давайте создадим что-то стоящее.",
      subtitle:
        "Есть сайт, бот или идея? Напишите мне — отвечаю быстро, поставляю ещё быстрее.",
      telegram: "Написать в Telegram",
      email: "Написать на почту",
      github: "GitHub",
      footer: `© 2026 Риад — Full-Stack разработчик`,
      location: "Баку · Азербайджан 🇦🇿",
    },
  },
};

export type Dict = (typeof DICT)["en"];
