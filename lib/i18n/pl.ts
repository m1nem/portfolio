import type { Dictionary } from "@/lib/i18n/en";
import type { ProjectStatus, ProjectType } from "@/types";

export const pl: Dictionary = {
  meta: {
    siteDescription:
      "Młody programista tworzący nowoczesne aplikacje webowe, boty Discord i narzędzia do automatyzacji. Rozwijam się w kierunku zleceń freelancerskich i studiów.",
    siteLongDescription:
      "m1nem — młody programista tworzący nowoczesne aplikacje webowe, boty Discord i narzędzia do automatyzacji. Portfolio projektów osobistych i narzędzi opartych na React, Next.js, TypeScript i Python.",
    keywords: [
      "m1nem",
      "programista",
      "full stack developer",
      "next.js",
      "react",
      "boty discord",
      "tworzenie stron",
      "AI",
      "automatyzacja",
    ],
    about: {
      title: "O mnie",
      description:
        "m1nem — młody programista tworzący nowoczesne aplikacje webowe, boty Discord i narzędzia do automatyzacji. Celuję w pracę jako freelancer i studia informatyczne.",
    },
    skills: {
      title: "Umiejętności",
      description:
        "Technologie, z których korzystam przy tworzeniu nowoczesnych aplikacji — React, Next.js, TypeScript, Python, PostgreSQL i inne.",
    },
    services: {
      title: "Usługi",
      description:
        "Przejrzyste ceny od za strony biznesowe, automatyzacje i chatboty AI, scrapery oraz dedykowane aplikacje webowe.",
    },
    projects: {
      title: "Projekty",
      description:
        "Rozwiązania biznesowe gotowe dla klientów oraz projekty open source — aplikacje webowe, e-commerce, automatyzacje, narzędzia desktopowe i eksperymenty.",
    },
    contact: {
      title: "Kontakt",
      description:
        "Skontaktuj się z m1nem — strony biznesowe, automatyzacje, chatboty AI, scrapery i dedykowane aplikacje webowe. Odpowiedź w ciągu 24 godzin.",
    },
  },
  common: {
    role: "Programista",
    available: "Dostępny do zleceń",
    availableCompact: "Dostępny",
    skipToContent: "Przejdź do treści",
    open: "Otwórz",
    theme: {
      groupLabel: "Motyw kolorystyczny",
      system: "Systemowy",
      light: "Jasny",
      dark: "Ciemny",
      titles: {
        system: "Motyw systemowy",
        light: "Jasny motyw",
        dark: "Ciemny motyw",
      },
      switchLabel: "Zmień motyw kolorystyczny",
    },
  },
  nav: {
    items: {
      home: "Start",
      about: "O mnie",
      skills: "Umiejętności",
      services: "Usługi",
      projects: "Projekty",
      contact: "Kontakt",
    },
    mainAria: "Nawigacja główna",
    mobileAria: "Nawigacja mobilna",
    dialogAria: "Menu nawigacji",
    homeAria: "przejdź na stronę główną",
    menuOpen: "Otwórz menu nawigacji",
    menuClose: "Zamknij menu nawigacji",
    hireMe: "Zleć projekt",
    startProject: "Rozpocznij projekt",
    drawerEyebrow: "// Nawigacja",
  },
  footer: {
    tagline:
      "Młody programista, który zarabia na studia kodem. Tworzę nowoczesne aplikacje webowe, boty Discord i narzędzia do pracy z danymi.",
    quickLinksTitle: "Skróty",
    quickLinksAria: "Linki w stopce",
    servicesTitle: "Usługi",
    servicesAria: "Usługi w stopce",
    services: {
      web: "Strony biznesowe",
      automation: "Automatyzacje i AI",
      apps: "Aplikacje webowe",
    },
    socialLabels: {
      github: "GitHub",
      discord: "Discord",
      x: "X",
      email: "E-mail",
      kofi: "Ko-fi",
    },
    newsletter: {
      title: "Bądź na bieżąco",
      desc: "Otrzymuj powiadomienia o nowych projektach i poradnikach.",
      label: "Adres e-mail do powiadomień",
      placeholder: "twoj@email.pl",
      submitAria: "Zapisz się na powiadomienia",
      invalidEmail: "Podaj poprawny adres e-mail",
      subscribed: "Zapisano",
    },
    madeWith: "Stworzone z",
    by: "przez",
    openSource: "Kod na GitHubie",
    rights: "Wszelkie prawa zastrzeżone.",
  },
  cta: {
    eyebrow: "// Gotowy, gdy Ty jesteś",
    home: {
      heading: "Zbudujmy razem coś konkretnego",
      text: "Współpracujmy. Od pomysłu po wdrożenie wnoszę nowoczesne technologie i praktyczne podejście do każdego projektu.",
      button: "Rozpocznij projekt",
    },
    about: {
      heading: "Stwórzmy razem coś wyjątkowego",
      text: "Masz pomysł na projekt? Napisz i przekujmy go w gotowy produkt.",
      button: "Napisz do mnie",
    },
    skills: {
      heading: "Potrzebujesz tego stacku w projekcie?",
      text: "Opisz, co budujesz — powiem Ci, jak bym to zrealizował.",
      button: "Rozpocznij projekt",
    },
    services: {
      heading: "Ustalmy zakres Twojego projektu",
      text: "Wybierz pakiet, podeślij szczegóły, a w ciągu 24 godzin wrócę z planem działania.",
      button: "Rozpocznij projekt",
    },
    projects: {
      heading: "Chcesz coś podobnego?",
      text: "Każdy projekt powyżej zaczął się od wiadomości. Wyślij swoją i zbudujmy kolejny.",
      button: "Rozpocznij projekt",
    },
  },
  home: {
    availabilityBadge: "OTWARTY NA ZLECENIA",
    availabilityQuarter: "Q1 2027",
    buildTag: "BUILD.2026",
    heroPrefix: "Tworzę",
    rotatingWords: ["szybkie strony", "narzędzia AI", "chatboty AI", "automatyzacje"],
    heroDesc:
      "Strony, chatboty AI i aplikacje webowe — szybki kod, który zdobywa klientów i automatyzuje powtarzalną pracę.",
    viewProjects: "Zobacz projekty",
    workTogether: "Współpracujmy",
    pillars: {
      fullStack: "STRONY",
      aiMl: "AI I AUTOMATYZACJE",
      webgl: "APLIKACJE",
    },
    network: {
      statusLabel: "STATUS.SYSTEMU",
      statusValue: "ONLINE",
      nodesLabel: "WĘZŁY",
    },
    stats: {
      projects: "PROJEKTÓW ONLINE",
      services: "GŁÓWNE USŁUGI",
      customCode: "WŁASNY KOD",
      remote: "ZDALNIE I LOKALNIE",
    },
    capabilities: {
      eyebrow: "Możliwości",
      title: "Z czym pracuję",
      desc: "Konkretny stack do tworzenia szybkich, skalowalnych i dopracowanych wizualnie produktów.",
      items: {
        fullstack: {
          title: "Full Stack Dev",
          desc: "React, Next.js, TypeScript, Node.js",
          tags: ["SPA", "SSR", "API"],
        },
        ai: {
          title: "AI i automatyzacja",
          desc: "Eksperymenty ML, boty, pipeline'y danych",
          tags: ["Machine Learning", "Scraping"],
        },
        discord: {
          title: "Boty Discord",
          desc: "Autorskie boty z moderacją, ekonomią i funkcjami narzędziowymi",
          tags: ["Moderacja", "Ekonomia", "Narzędzia"],
        },
        ui: {
          title: "UI / UX Design",
          desc: "Nowoczesne, responsywne interfejsy",
          tags: ["Figma", "Animacje", "Responsywność"],
        },
        db: {
          title: "Bazy danych",
          desc: "PostgreSQL, Redis, modelowanie danych",
          tags: ["PostgreSQL", "Redis", "Modelowanie"],
        },
        webgl: {
          title: "3D / WebGL",
          desc: "Three.js, R3F, eksperymenty z shaderami",
          tags: ["Three.js", "GLSL", "R3F"],
        },
      },
    },
    featured: {
      eyebrow: "Wybrane realizacje",
      title: "Projekty, które robią różnicę",
      desc: "Flagowe wydania, aplikacje webowe i narzędzia CLI zbudowane do rozwiązywania realnych zadań.",
      allProjects: "Wszystkie projekty",
      viewCase: "Zobacz projekt",
      viewRepo: "GitHub",
      tagLabel: "WYRÓŻNIONE",
      items: {
        aurora: {
          title: "Aurora Desktop",
          desc: "Flagowy, wieloplatformowy odtwarzacz muzyki z backendem w Rust, Tauri v2 i interfejsem w React — najnowsze wydanie zawiera playlisty, kolejkę i sterowanie audio.",
          stats: [
            { v: "Najnowsze", l: "Wydanie" },
            { v: "Tauri v2", l: "Framework" },
            { v: "Rust", l: "Backend" },
          ],
        },
        ecommerce: {
          title: "Modern Ecommerce",
          desc: "Problem: ciężkie stacki sklepowe są wolne we wdrożeniu i utrzymaniu. Rozwiązanie: sklep w jednym binarnym pliku Rust z SQLite, osadzonymi szablonami, panelem admina, motywem jasny/ciemny i i18n EN/PL. Efekt: ultra-lekki sklep z zamówieniami, stanami i auth PBKDF2.",
          stats: [
            { v: "Rust", l: "Backend" },
            { v: "SQLite", l: "Baza" },
            { v: "Admin", l: "Panel" },
          ],
        },
        ytplay: {
          title: "ytplay CLI",
          desc: "Szybki, wieloplatformowy odtwarzacz YouTube do terminala napisany w czystym C99 — oparty na yt-dlp i mpv ze streamowaniem, pobieraniem, audio-only i napisami.",
          stats: [
            { v: "C99", l: "Język" },
            { v: "mpv", l: "Odtwarzacz" },
            { v: "4K", l: "Presety" },
          ],
        },
      },
    },
  },
  about: {
    eyebrow: "O mnie",
    title: "Buduję przyszłość, linijka po linijce",
    introStart: "Jestem",
    introEnd:
      "17-letnim programistą — tworzę własne projekty, poznaję nowoczesne technologie i konsekwentnie dążę do pracy jako freelancer.",
    stats: {
      age: "Lat",
      projects: "Projektów",
      stack: "Ulubiony stack",
      goal: "Kolejny cel",
      goalValue: "Freelance",
    },
    journeyEyebrow: "Moja droga",
    paragraphs: [
      "Wszystko zaczęło się od zwykłej ciekawości, jak działają strony i programy. Z czasem przerodziło się to w tworzenie aplikacji full-stack, narzędzi do automatyzacji i interaktywnych interfejsów.",
      "Dziś realizuję coraz ambitniejsze projekty — od stron internetowych, przez boty i skrypty, po dopracowane interfejsy — przy każdym kolejnym stawiając sobie poprzeczkę trochę wyżej.",
      "Moim celem jest przełożyć umiejętności zdobyte przy projektach osobistych na realne zlecenia dla klientów i rozwijać się z każdą następną realizacją.",
    ],
    quickFacts: [
      { label: "Obecnie buduję", value: "Projekty osobiste i portfolio" },
      { label: "Kierunek nauki", value: "AI, WebGL, architektura systemów" },
      { label: "Dostępność", value: "Otwarty na pierwszych klientów" },
      { label: "Lokalizacja", value: "Zdalnie / Polska i świat" },
    ],
    terminal: {
      whoami: "m1nem — programista · 17 lat",
      mission1: "tworzę realne projekty, uczę się przez praktykę.",
      mission2: "zmierzam w stronę pracy jako freelancer.",
      availability: "● otwarty na pierwszych klientów",
    },
    whatIBuild: {
      eyebrow: "Co tworzę",
      items: {
        web: { title: "Aplikacje webowe", desc: "SSR, SPA, API" },
        bots: { title: "Boty i automatyzacje", desc: "Moderacja, skrypty" },
        data: { title: "Praca z danymi", desc: "Pipeline'y, scrapery" },
        ui: { title: "UI/UX Design", desc: "Animacje, responsywność" },
      },
    },
    coreValues: {
      eyebrow: "Wartości",
      headingLine1: "Zasady, z których",
      headingLine2: "nie rezygnuję.",
      items: {
        curiosity: {
          title: "Najpierw ciekawość",
          desc: "Stale sprawdzam nowe technologie i rozwiązania",
        },
        quality: {
          title: "Dbałość o jakość",
          desc: "Czysty kod i przemyślane detale",
        },
        user: {
          title: "Blisko użytkownika",
          desc: "Tworzę rzeczy, z których po prostu dobrze się korzysta",
        },
        goal: {
          title: "Nastawienie na cel",
          desc: "Konsekwentnie buduję drogę do freelance'u i studiów",
        },
      },
    },
    timeline: {
      eyebrow: "Historia",
      title: "Od ciekawości do realnych projektów",
      items: {
        start: {
          badge: "START",
          title: "Ciekawość",
          desc: "Pierwsze eksperymenty ze stronami i programowaniem — poznawanie tego, jak rzeczy działają, przez ich budowanie.",
        },
        building: {
          badge: "ROZWÓJ",
          title: "Własne projekty",
          desc: "Przejście z poradników do kompletnych projektów osobistych: aplikacji webowych, botów i małych narzędzi do automatyzacji.",
        },
        now: {
          badge: "TERAZ",
          title: "Full-Stack Development",
          desc: "Praca w React, Next.js, TypeScript, Pythonie i nowoczesnym ekosystemie — coraz bardziej ambitne realizacje.",
        },
        next: {
          badge: "DALEJ",
          title: "Praca jako freelancer",
          desc: "Przełożenie projektów z portfolio i umiejętności technicznych na realne zlecenia dla klientów.",
        },
      },
    },
    techArsenal: {
      eyebrow: "Arsenał technologiczny",
      title: "Nowoczesne narzędzia do konkretnych zadań",
    },
  },
  skills: {
    eyebrow: "Umiejętności techniczne",
    title: "Narzędzia, które znam",
    desc: "Od dopracowanych interfejsów po solidny backend — oto stack, w którym zamieniam pomysły w działające produkty.",
    sectionCore: "01 / Fundament",
    sectionDepth: "02 / Zaplecze",
    depthHeadingLine1: "Zbudowane w praktyce,",
    depthHeadingLine2: "nie tylko na poradnikach.",
    depthDesc:
      "Każdy projekt był pretekstem do nauczenia się czegoś nowego — od architektury komponentów po API po stronie serwera.",
    levels: {
      core: "Fundament",
      comfortable: "Swobodnie",
      working: "W praktyce",
      learning: "W nauce",
    },
    radial: {
      html: "Semantyka, dostępność",
      css: "Tailwind CSS, animacje",
      js: "ES6+, async/await",
      react: "Hooki, kontekst, komponenty",
    },
    bars: {
      nextjs: { label: "Next.js", note: "App Router, SSR, SSG" },
      ts: { label: "TypeScript", note: "Typowanie, interfejsy" },
      python: { label: "Python", note: "discord.py, skrypty" },
      db: { label: "Bazy danych", note: "PostgreSQL, modelowanie danych" },
    },
    levelingUp: {
      eyebrow: "Ciągły rozwój",
      title: "Stack się zmienia — ja też.",
      desc: "Obecnie zgłębiam AI/ML, shadery WebGL i projektowanie systemów.",
      badge: "W trakcie",
      items: {
        ai: {
          title: "AI / ML",
          desc: "Trening modeli, embeddingi, pipeline'y inferencji",
        },
        webgl: {
          title: "WebGL / GLSL",
          desc: "Shadery, raymarching, grafika na GPU",
        },
        system: {
          title: "System Design",
          desc: "Skalowanie, kolejki, cache, stan rozproszony",
        },
      },
    },
  },
  services: {
    eyebrow: "Usługi i cennik",
    title: "Przejrzyste ceny, solidne efekty",
    desc: "Dopasowane rozwiązania cyfrowe na miarę potrzeb. Każdy projekt obejmuje czysty kod, responsywny design i bezpośredni kontakt.",
    premium: "Premium",
    requestThis: "Zamów",
    reassurance:
      "Szybki kod pisany na miarę — bez ciężkiego szablonu. Chcesz sam edytować treści? Zapewnię prosty panel edycji lub stałą opcję utrzymania.",
    projectTypes: {
      "Business Website": "Strona biznesowa",
      "Automation / AI Chatbot": "Automatyzacja / chatbot AI",
      "Custom Web App": "Dedykowana aplikacja webowa",
      "Interactive HTML5": "Interaktywny HTML5",
      Other: "Inne",
    } satisfies Record<ProjectType, string>,
    items: {
      websites: {
        title: "Strony biznesowe i landing page",
        desc: "Szybkie, mobilne strony zaprojektowane tak, by zamieniać odwiedzających w klientów.",
        includes: ["Indywidualny design", "Podstawy SEO", "Formularz i zbieranie leadów"],
      },
      automations: {
        title: "Automatyzacje, chatboty AI i scrapery",
        desc: "Oszczędzaj czas dzięki asystentom AI, cyklicznym scraperom i automatyzacji procesów.",
        includes: ["Chatbot AI / bot Discord", "Scrapery i dashboardy", "Harmonogram i integracje"],
      },
      webapps: {
        title: "Dedykowane aplikacje webowe / interaktywny HTML5",
        desc: "Dopasowane dashboardy, przepływy e-commerce i interaktywne doświadczenia HTML5.",
        includes: ["Funkcje full-stack", "Logowanie, płatności i baza", "Ruch i interaktywny UI"],
      },
    },
    included: {
      eyebrow: "W każdym projekcie",
      title: "Co jest w cenie?",
      desc: "Każde zlecenie zawiera pełny kod źródłowy, pomoc przy wdrożeniu, rozsądne poprawki w trakcie pracy oraz naprawę błędów wykrytych po starcie w ramach ustalonego zakresu.",
      items: {
        revisions: {
          title: "Rozsądne poprawki",
          desc: "Dopracowanie szczegółów w trakcie realizacji, w ramach zakresu.",
        },
        source: {
          title: "Kod źródłowy",
          desc: "Po zakończeniu otrzymujesz kompletny kod projektu.",
        },
        deploy: {
          title: "Pomoc z wdrożeniem",
          desc: "Pomogę uruchomić projekt na wybranym hostingu.",
        },
        fixes: {
          title: "Poprawki po starcie",
          desc: "Naprawa błędów dotyczących dostarczonego zakresu.",
        },
      },
    },
    unsure: {
      title: "Nie wiesz, który pakiet wybrać?",
      desc: "Opisz swój pomysł, a zaproponuję odpowiedni zakres — bez zobowiązań.",
      button: "Zadaj pytanie",
    },
  },
  projects: {
    eyebrow: "Projekty",
    title: "Realizacje i eksperymenty",
    desc: "Najpierw rozwiązania biznesowe gotowe dla klientów, niżej narzędzia open source i eksperymenty z labu.",
    filterAria: "Filtruj projekty według kategorii",
    featuredLabel: "Flagowy",
    sourceCode: "GitHub",
    results: {
      one: "wynik",
      few: "wyniki",
      many: "wyników",
    },
    categories: {
      All: "Wszystkie",
      Web: "Web",
      Bots: "Boty",
      Automation: "Automatyzacja",
      Desktop: "Desktop",
      Tools: "Narzędzia",
    },
    statuses: {
      Built: "Gotowy",
      Prototype: "Prototyp",
      "In Development": "W budowie",
      "Coming Soon": "Wkrótce",
    } satisfies Record<ProjectStatus, string>,
    groups: {
      business: {
        eyebrow: "Rozwiązania dla klientów",
        title: "Biznes i rozwiązania dla klientów",
        desc: "Aplikacje webowe, e-commerce, automatyzacje AI i scrapery — każdy opisany jako problem, rozwiązanie i efekt.",
      },
      lab: {
        eyebrow: "Lab i open source",
        title: "Lab / Open Source",
        desc: "AuroraMP, narzędzia CLI i systemowe, utilitki Wayland oraz gry i eksperymenty tworzone jawnie.",
      },
    },
    items: {
      aurora: {
        title: "Aurora Desktop",
        desc: "Flagowy desktopowy odtwarzacz muzyki oparty na backendzie w Rust, Tauri v2, React i TypeScript. Najnowsze wydanie zawiera playlisty, kolejkę i sterowanie audio.",
      },
      waylandMouseTurbo: {
        title: "Wayland Mouse Turbo",
        desc: "Natywny rapidfire (auto-clicker) dla Waylanda na Linux evdev i uinput. Zawiera lekkie GUI w GTK4, tryb --headless z usługami (systemd, dinit, runit, s6) i skrypt instalacyjny cross-distro.",
      },
      ytplay: {
        title: "ytplay",
        desc: "Szybkie, wieloplatformowe narzędzie CLI w czystym C (C99) do wyszukiwania, streamowania i pobierania filmów z YouTube. Domyślnie używa mpv i yt-dlp, wspiera napisy, audio-only i presety do 4K.",
      },
      sift: {
        title: "sift",
        desc: "Bezpieczny, wieloplatformowy organizer plików CLI w Pythonie. Sortuje do 8 kategorii (z opcjonalnym wykrywaniem po zawartości), zmienia nazwy po szablonach, archiwizuje ZIP/TAR.GZ i oferuje dry-run oraz --undo.",
      },
      ecommerce: {
        title: "Modern Ecommerce",
        desc: "Problem: ciężkie stacki sklepowe są wolne we wdrożeniu i utrzymaniu. Rozwiązanie: sklep w jednym binarnym pliku Rust z SQLite, osadzonymi szablonami, panelem admina, motywem jasny/ciemny i i18n EN/PL. Efekt: ultra-lekki sklep z zamówieniami, stanami i auth PBKDF2.",
      },
      portfolio: {
        title: "Portfolio programisty",
        desc: "Problem: szablony nie pokazują realnej pracy inżynierskiej. Rozwiązanie: szybkie portfolio Next.js z konkretnymi case studies i kontaktem. Efekt: wiarygodna obecność dla klientów.",
      },
      modbot: {
        title: "ModerationBot",
        desc: "Problem: ręczna moderacja Discorda nie skaluje się. Rozwiązanie: bot Rust + Serenity z numerowanymi sprawami /ban, /warn i /purge, regułami AutoMod, weryfikacją, ticketami i SQLite. Efekt: samohostowana moderacja z embedami modlog i opcjonalnym menedżerem Slint.",
      },
      webhook: {
        title: "DealScraper Webhook",
        desc: "Problem: rozproszone okazje trudno śledzić. Rozwiązanie: scraper FastAPI i Playwright wysyłający dane na Discorda przez webhooki. Efekt: automatyczne alerty, zależne od obsługiwanej strony.",
      },
      taskflow: {
        title: "TaskFlow Manager",
        desc: "Problem: zespoły potrzebują prostej wspólnej tablicy zadań. Rozwiązanie: Kanban Next.js 16 + PostgreSQL z drag-and-drop, linkami zaproszeń, komentarzami, live sync SSE i auth EN/PL. Efekt: kompletny, gotowy menedżer zadań dla zespołów.",
      },
    },
  },
  mockups: {
    chromeEcommerce: "modern-ecommerce · sklep",
    storeTheme: "Motyw",
    storeLang: "EN / PL",
    storeCart: "Koszyk · 2",
    storeProducts: "Nowości",
    storeSale: "Promocja",
    storeAdmin: "Panel admina",
    chromeDiscord: "ModerationBot · discord",
    autoModActive: "AutoMod włączony",
    log: "Modlog",
    modBotName: "ModerationBot",
    modEmbedTag: "sprawa #0142",
    modBan: "/ban @user — raid",
    modWarn: "/warn @user — spam + caps",
    modPurge: "/purge 50 — #general",
    modStorage: "SQLite · bez zewnętrznych usług",
    modCase: "embed modlog",
    chromeKanban: "taskflow · kanban",
    kanbanTodo: "Do zrobienia",
    kanbanDoing: "W trakcie",
    kanbanDone: "Gotowe",
    kanbanLive: "Live sync",
    kanbanCollaborators: "Zaproszenia · 4 osoby",
    priorityHigh: "Wysoki",
    priorityMed: "Średni",
    priorityLow: "Niski",
    chromeScraper: "DealScraper — prototyp",
    proxiesLoaded: "[ok] załadowano proxy: 12",
    recordsParsed: "[dane] przetworzono 48 rekordów",
    payloadDelivered: "[hook] wysłano dane ▸ discord",
    running: "działa",
    chromeMusic: "aurora-desktop",
    chromeTurbo: "wayland-mouse-turbo · gtk4",
    turboActive: "evdev grab · uinput",
    turboTrigger: "Przycisk",
    turboRate: "Tempo",
    turboDelay: "Opóźnienie",
    chromeYtplay: "ytplay — cli stream",
    ytplaySearching: "ytsearch8: lofi hip hop",
    ytplayStreaming: "[mpv] stream 1080p",
    chromeCli: "sift — cli organizer",
    compressing: "kompresowanie…",
    files: {
      one: "plik",
      few: "pliki",
      many: "plików",
    },
  },
  contact: {
    eyebrow: "Skontaktuj się",
    title: "Współpracujmy",
    desc: "Masz pomysł na projekt? Niezależnie od tego, czy potrzebujesz strony biznesowej, automatyzacji, chatbota AI, scrapera czy aplikacji webowej — napisz.",
    bookingCta: "Zarezerwuj rozmowę",
    info: {
      email: "E-mail",
      discord: "Discord",
      responseTime: "Czas odpowiedzi",
      responseValue: "Do 24 godzin",
    },
    form: {
      title: "Wyślij wiadomość",
      desc: "Wypełnij formularz — wiadomość trafi prosto na moją skrzynkę.",
      badge: "AKTUALNIE_TWORZĘ",
      nameLabel: "Imię",
      namePlaceholder: "Twoje imię",
      emailLabel: "E-mail",
      emailPlaceholder: "twoj@email.pl",
      typeLabel: "Typ projektu",
      optional: "Opcjonalnie",
      typePlaceholder: "Wybierz typ projektu…",
      messageLabel: "Wiadomość",
      messagePlaceholder: "Opowiedz o projekcie, celach, terminie i budżecie…",
      footerNote: "Zero spamu. Zero newsletterów. Sama odpowiedź.",
      submit: "Wyślij wiadomość",
      sending: "Wysyłanie...",
      successTitle: "Wiadomość wysłana",
      successDesc:
        "Dzięki za kontakt — odezwę się w ciągu 24 godzin. W międzyczasie możesz spokojnie rozejrzeć się po stronie.",
      sendAnother: "Wyślij kolejną",
      errors: {
        nameRequired: "Imię jest wymagane",
        nameShort: "Imię musi mieć co najmniej 2 znaki",
        nameLong: "Imię jest zbyt długie",
        emailRequired: "Adres e-mail jest wymagany",
        emailInvalid: "Podaj poprawny adres e-mail",
        messageRequired: "Wiadomość jest wymagana",
        messageShort: "Napisz proszę trochę więcej szczegółów",
        messageLong: "Wiadomość jest zbyt długa (maks. 3000 znaków)",
        notConfiguredPrefix: "Formularz nie jest skonfigurowany. Napisz bezpośrednio na ",
        notConfiguredSuffix: ".",
        serverError:
          "Coś poszło nie tak podczas wysyłania wiadomości. Spróbuj ponownie za chwilę.",
        networkError:
          "Brak połączenia z serwerem. Sprawdź sieć i spróbuj ponownie — albo napisz bezpośrednio na e-mail.",
      },
    },
    card: {
      online: "Online",
      title: "Szybka odpowiedź",
      desc: "Zazwyczaj odpisuję w ciągu 24 godzin. Niezależnie od tego, czy potrzebujesz strony, automatyzacji czy aplikacji webowej — chętnie pomogę.",
      ownerLabel: "Właściciel",
      timezoneLabel: "Strefa czasowa",
      timezoneValue: "Elastyczna / zdalnie",
      availabilityLabel: "Dostępność",
      availabilityValue: "Otwarty na zlecenia",
      replyLabel: "Typowa odpowiedź",
      replyValue: "W ciągu ~24 godzin",
      preferDiscord: "// Wolisz Discorda?",
      fastest: "Najszybciej",
    },
  },
  notFound: {
    eyebrow: "// BŁĄD 404",
    title: "Ta strona zniknęła z sieci.",
    desc: "Szukana trasa nie istnieje (albo jeszcze jej nie zbudowałem). Wróć na stronę główną i zacznij od początku.",
    homeButton: "Wróć na główną",
    contactButton: "Skontaktuj się",
  },
};
