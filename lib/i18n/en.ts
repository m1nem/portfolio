import type { ProjectCategory, ProjectStatus, ProjectType, SkillLevel } from "@/types";

export const en = {
  meta: {
    siteDescription:
      "Teenage developer building modern web apps, Discord bots and automation tools. Working toward freelance work and funding college through code.",
    siteLongDescription:
      "m1nem — Teenage developer building modern web apps, Discord bots and automation tools. Portfolio of personal projects, experiments and tools built with React, Next.js, TypeScript and Python.",
    keywords: [
      "m1nem",
      "developer",
      "full stack developer",
      "next.js developer",
      "react developer",
      "discord bot developer",
      "web development",
      "AI",
      "automation",
    ],
    about: {
      title: "About",
      description:
        "m1nem — Teenage developer building modern web apps, Discord bots and automation tools. Working toward freelance work and funding college through code.",
    },
    skills: {
      title: "Skills",
      description:
        "The stack m1nem uses to ship modern web apps — React, Next.js, TypeScript, Python, PostgreSQL and more.",
    },
    services: {
      title: "Services",
      description:
        "Transparent starting prices for business websites, automations and AI chatbots, scrapers and custom web apps.",
    },
    projects: {
      title: "Projects",
      description:
        "Client-ready business solutions plus open-source lab projects — web apps, e-commerce, automation, desktop tools and experiments.",
    },
    contact: {
      title: "Contact",
      description:
        "Get in touch with m1nem — business websites, automation, AI chatbots, scrapers and custom web apps. Responses within 24 hours.",
    },
  },
  common: {
    role: "Developer",
    available: "Available for work",
    availableCompact: "Available",
    skipToContent: "Skip to content",
    open: "Open",
    theme: {
      groupLabel: "Color theme",
      system: "System",
      light: "Light",
      dark: "Dark",
      titles: {
        system: "System theme",
        light: "Light theme",
        dark: "Dark theme",
      },
      switchLabel: "Switch color theme",
    },
  },
  nav: {
    items: {
      home: "Home",
      about: "About",
      skills: "Skills",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
    },
    mainAria: "Main navigation",
    mobileAria: "Mobile navigation",
    dialogAria: "Navigation menu",
    homeAria: "go to home",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    hireMe: "Hire me",
    startProject: "Start a project",
    drawerEyebrow: "// Navigation",
  },
  footer: {
    tagline:
      "Teenage developer funding college through code. Building modern web apps, Discord bots, and data tools.",
    quickLinksTitle: "Quick Links",
    quickLinksAria: "Footer quick links",
    servicesTitle: "Services",
    servicesAria: "Footer services",
    services: {
      web: "Business Websites",
      automation: "Automation & AI",
      apps: "Custom Web Apps",
    },
    socialLabels: {
      github: "GitHub",
      discord: "Discord",
      x: "X",
      email: "Email",
      kofi: "Ko-fi",
    },
    newsletter: {
      title: "Stay Updated",
      desc: "Get notified about new projects and tutorials.",
      label: "Email address for updates",
      placeholder: "you@example.com",
      submitAria: "Subscribe to updates",
      invalidEmail: "Enter a valid email",
      subscribed: "Subscribed",
    },
    madeWith: "Made with",
    by: "by",
    openSource: "Open source on GitHub",
    rights: "All rights reserved.",
  },
  cta: {
    eyebrow: "// Ready when you are",
    home: {
      heading: "Ready to Build Something Amazing?",
      text: "Let's collaborate. From concept to deployment I bring cutting-edge tech and creative problem-solving to every project.",
      button: "Start a Project",
    },
    about: {
      heading: "Let's Create Something Extraordinary",
      text: "Have a project in mind? Let's talk and turn your idea into reality.",
      button: "Contact Me",
    },
    skills: {
      heading: "Need This Stack on Your Project?",
      text: "Tell me what you're building — I'll tell you how I'd ship it.",
      button: "Start a Project",
    },
    services: {
      heading: "Let's Scope Your Project",
      text: "Pick a tier, send me the details, and I'll come back within 24 hours with a plan.",
      button: "Start a Project",
    },
    projects: {
      heading: "Want Something Like These?",
      text: "Every project above started as a message. Send yours and let's build the next one.",
      button: "Start a Project",
    },
  },
  home: {
    availabilityBadge: "Available for Projects",
    availabilityQuarter: "Q1 2027",
    buildTag: "BUILD.2026",
    heroPrefix: "I build",
    rotatingWords: ["web apps", "fast websites", "AI chatbots", "automations"],
    heroDesc:
      "Custom websites, AI chatbots, and web apps — fast code built to bring clients and automate manual work.",
    viewProjects: "View Projects",
    workTogether: "Let's Work Together",
    pillars: {
      fullStack: "WEBSITES",
      aiMl: "AI AUTOMATION",
      webgl: "WEB APPS",
    },
    network: {
      statusLabel: "SYSTEM.STATUS",
      statusValue: "ONLINE",
      nodesLabel: "NODES",
    },
    stats: {
      projects: "PROJECTS SHIPPED",
      services: "CORE SERVICES",
      customCode: "CUSTOM CODE",
      remote: "REMOTE & LOCAL",
    },
    capabilities: {
      eyebrow: "Capabilities",
      title: "What I build with",
      desc: "A focused stack for shipping fast, scalable and visually sharp products.",
      items: {
        fullstack: {
          title: "Full Stack Dev",
          desc: "React, Next.js, TypeScript, Node.js",
          tags: ["SPA", "SSR", "API"],
        },
        ai: {
          title: "AI & Automation",
          desc: "ML experiments, bots, data pipelines",
          tags: ["Machine Learning", "Scraping"],
        },
        discord: {
          title: "Discord Bots",
          desc: "Custom bots with moderation, economy and utility features",
          tags: ["Moderation", "Economy", "Utility"],
        },
        ui: {
          title: "UI / UX Design",
          desc: "Modern, responsive interfaces",
          tags: ["Figma", "Motion", "Responsive"],
        },
        db: {
          title: "Database",
          desc: "PostgreSQL, Redis, data modeling",
          tags: ["PostgreSQL", "Redis", "Data modeling"],
        },
        webgl: {
          title: "3D / WebGL",
          desc: "Three.js, R3F, shader experiments",
          tags: ["Three.js", "GLSL", "R3F"],
        },
      },
    },
    featured: {
      eyebrow: "Featured Work",
      title: "Projects That Make Impact",
      desc: "Flagship releases, web builds and CLI tools crafted to solve real problems.",
      allProjects: "All projects",
      viewCase: "View case",
      viewRepo: "GitHub",
      tagLabel: "FEATURED",
      items: {
        aurora: {
          title: "Aurora Desktop",
          desc: "Flagship cross-platform music player with a Rust backend, Tauri v2 shell and React interface — latest releases include playlists, queues and audio controls.",
          stats: [
            { v: "Latest", l: "Latest" },
            { v: "Tauri v2", l: "Framework" },
            { v: "Rust", l: "Backend" },
          ],
        },
        ecommerce: {
          title: "Modern Ecommerce",
          desc: "Problem: heavy storefront stacks are slow to deploy and maintain. Solution: single-binary Rust storefront with SQLite, embedded templates, admin panel, dark/light theme and EN/PL i18n. Result: an ultra-lightweight shop with orders, stock and PBKDF2 admin auth.",
          stats: [
            { v: "Rust", l: "Backend" },
            { v: "SQLite", l: "Database" },
            { v: "Admin", l: "Panel" },
          ],
        },
        ytplay: {
          title: "ytplay CLI",
          desc: "Fast, cross-platform YouTube terminal player written in pure C99 — powered by yt-dlp and mpv with streaming, downloads, audio-only mode and subtitles.",
          stats: [
            { v: "C99", l: "Language" },
            { v: "mpv", l: "Player" },
            { v: "4K", l: "Presets" },
          ],
        },
      },
    },
  },
  about: {
    eyebrow: "About Me",
    title: "Building the Future, One Line at a Time",
    introStart: "I'm",
    introEnd:
      "a 17-year-old developer building projects, learning modern technologies and working toward turning coding into freelance work.",
    stats: {
      age: "Years Old",
      projects: "Projects Built",
      stack: "Favorite Stack",
      goal: "Next Goal",
      goalValue: "Freelance",
    },
    journeyEyebrow: "The Journey",
    paragraphs: [
      "What started as curiosity about how websites and software work grew into building full-stack apps, automation tools and interactive experiences.",
      "Today I build increasingly ambitious projects across web development, automation, bots and interactive experiences — each one pushing my limits a little further.",
      "My goal is to turn the skills I've built through personal projects into real freelance work while continuing to improve with every project.",
    ],
    quickFacts: [
      { label: "Currently building", value: "Personal projects & portfolio" },
      { label: "Learning focus", value: "AI, WebGL, system design" },
      { label: "Availability", value: "Open to first clients" },
      { label: "Based", value: "Remote / Worldwide" },
    ],
    terminal: {
      whoami: "m1nem — developer · 17 y/o",
      mission1: "build real projects, learn by shipping.",
      mission2: "grow toward freelance work.",
      availability: "● open to first clients",
    },
    whatIBuild: {
      eyebrow: "What I Build",
      items: {
        web: { title: "Modern Web Apps", desc: "SSR, SPA, APIs" },
        bots: { title: "AI-Powered Bots", desc: "Moderation, automation" },
        data: { title: "Data Solutions", desc: "Pipelines, scrapers" },
        ui: { title: "UI/UX Design", desc: "Motion, responsive, systems" },
      },
    },
    coreValues: {
      eyebrow: "Core Values",
      headingLine1: "Principles I don't",
      headingLine2: "compromise on.",
      items: {
        curiosity: {
          title: "Curiosity First",
          desc: "Always exploring new tech and approaches",
        },
        quality: {
          title: "Quality Obsessed",
          desc: "Clean code and thoughtful details",
        },
        user: {
          title: "User Focused",
          desc: "Building things people enjoy using",
        },
        goal: {
          title: "Goal Driven",
          desc: "Working toward freelance work and college",
        },
      },
    },
    timeline: {
      eyebrow: "My Journey",
      title: "From curiosity to building real projects",
      items: {
        start: {
          badge: "START",
          title: "Curiosity",
          desc: "Started experimenting with websites and programming — figuring out how things work by building them.",
        },
        building: {
          badge: "BUILDING",
          title: "Building Projects",
          desc: "Moved from tutorials into complete personal projects: web apps, bots and small automation tools.",
        },
        now: {
          badge: "NOW",
          title: "Full-Stack Development",
          desc: "Building with React, Next.js, TypeScript, Python and modern tooling — shipping more ambitious projects.",
        },
        next: {
          badge: "NEXT",
          title: "Freelance Work",
          desc: "Turning portfolio projects and technical skills into real client work.",
        },
      },
    },
    techArsenal: {
      eyebrow: "Tech Arsenal",
      title: "Modern tools for modern solutions",
    },
  },
  skills: {
    eyebrow: "Technical Skills",
    title: "Tools I Master",
    desc: "From pixel-perfect UIs to robust backends — here's the stack I use to bring ideas to life.",
    sectionCore: "01 / Core Craft",
    sectionDepth: "02 / Stack Depth",
    depthHeadingLine1: "Built through hands-on work,",
    depthHeadingLine2: "not just tutorials.",
    depthDesc:
      "Every project here was an excuse to learn something new — from component architecture to backend APIs and everything in between.",
    levels: {
      core: "Core",
      comfortable: "Comfortable",
      working: "Working with",
      learning: "Learning",
    } satisfies Record<SkillLevel, string>,
    radial: {
      html: "Semantic markup, accessibility",
      css: "Tailwind CSS, animations",
      js: "ES6+, async/await",
      react: "Hooks, context, component design",
    },
    bars: {
      nextjs: { label: "Next.js", note: "App Router, SSR, SSG" },
      ts: { label: "TypeScript", note: "Type safety, interfaces" },
      python: { label: "Python", note: "discord.py, scripting" },
      db: { label: "Databases", note: "PostgreSQL, data modeling" },
    },
    levelingUp: {
      eyebrow: "Always Leveling Up",
      title: "The stack evolves — and so do I.",
      desc: "Currently diving deeper into AI/ML, WebGL shaders, and system design.",
      badge: "In progress",
      items: {
        ai: {
          title: "AI / ML",
          desc: "Model training, embeddings, inference pipelines",
        },
        webgl: {
          title: "WebGL / GLSL",
          desc: "Shaders, raymarching, GPU-driven visuals",
        },
        system: {
          title: "System Design",
          desc: "Scaling, queues, caching, distributed state",
        },
      },
    },
  },
  services: {
    eyebrow: "Services & Pricing",
    title: "Transparent Pricing, Exceptional Results",
    desc: "High-quality digital solutions tailored to your needs. Every project includes clean code, responsive design, and direct communication.",
    premium: "Premium",
    requestThis: "Request this",
    reassurance:
      "Built with fast custom code — not a heavy template. Want to edit content yourself? I'll include a simple editing panel or an ongoing maintenance option.",
    projectTypes: {
      "Business Website": "Business Website",
      "Automation / AI Chatbot": "Automation / AI Chatbot",
      "Custom Web App": "Custom Web App",
      "Interactive HTML5": "Interactive HTML5",
      Other: "Other",
    } satisfies Record<ProjectType, string>,
    items: {
      websites: {
        title: "Business Websites & Landing Pages",
        desc: "Fast, mobile-first sites built to turn visitors into enquiries and customers.",
        includes: ["Custom design", "SEO basics", "Contact & lead capture"],
      },
      automations: {
        title: "Automations, AI Chatbots & Scrapers",
        desc: "Save time with AI chat assistants, scheduled scrapers and workflow automation.",
        includes: ["AI chatbot / Discord bot", "Scrapers & dashboards", "Scheduled runs & integrations"],
      },
      webapps: {
        title: "Custom Web Apps / Interactive HTML5",
        desc: "Tailored dashboards, e-commerce flows and interactive HTML5 experiences.",
        includes: ["Full-stack features", "Auth, payments & database", "Motion & interactive UI"],
      },
    },
    included: {
      eyebrow: "Every Project",
      title: "What's Included?",
      desc: "Every project comes with the full source code, deployment help, reasonable revisions during development, and post-launch bug fixes for issues in the delivered scope.",
      items: {
        revisions: {
          title: "Reasonable Revisions",
          desc: "Focused revisions during development, scoped to the project.",
        },
        source: {
          title: "Source Code",
          desc: "You get the full source when the project is delivered.",
        },
        deploy: {
          title: "Deployment Help",
          desc: "I'll help you get it running on your host of choice.",
        },
        fixes: {
          title: "Post-launch Fixes",
          desc: "Bug fixes for issues in the delivered scope.",
        },
      },
    },
    unsure: {
      title: "Not sure which tier fits?",
      desc: "Describe your project and I'll recommend the right scope — no pressure.",
      button: "Ask a question",
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Work & Experiments",
    desc: "Client-ready business solutions first, then open-source lab tools and experiments.",
    filterAria: "Filter projects by category",
    featuredLabel: "Flagship",
    sourceCode: "GitHub",
    results: {
      one: "result",
      few: "results",
      many: "results",
    },
    categories: {
      All: "All",
      Web: "Web",
      Bots: "Bots",
      Automation: "Automation",
      Desktop: "Desktop",
      Tools: "Tools",
    } satisfies Record<"All" | ProjectCategory, string>,
    statuses: {
      Built: "Built",
      Prototype: "Prototype",
      "In Development": "In Development",
      "Coming Soon": "Coming Soon",
    } satisfies Record<ProjectStatus, string>,
    groups: {
      business: {
        eyebrow: "Client Solutions",
        title: "Business & Client Solutions",
        desc: "Web apps, e-commerce, AI automation and scrapers — each framed as problem, solution and result.",
      },
      lab: {
        eyebrow: "Lab & Open Source",
        title: "Lab / Open Source",
        desc: "AuroraMP, CLI and system tools, Wayland utilities and games/experiments built in the open.",
      },
    },
    items: {
      aurora: {
        title: "Aurora Desktop",
        desc: "Flagship desktop music player built with a Rust backend, Tauri v2, React and TypeScript. Latest release includes playlists, queue management and audio controls.",
      },
      waylandMouseTurbo: {
        title: "Wayland Mouse Turbo",
        desc: "Wayland-native same-button rapidfire clicker on Linux evdev and uinput. Ships with a GTK4 GUI, --headless mode with user services (systemd, dinit, runit, s6) and a cross-distro install script.",
      },
      ytplay: {
        title: "ytplay",
        desc: "Fast, cross-platform CLI tool in pure C (C99) to search, stream and download YouTube videos. Uses mpv and yt-dlp by default with subtitles, audio-only mode and presets up to 4K.",
      },
      sift: {
        title: "sift",
        desc: "Safe, cross-platform Python CLI file organizer sorting into 8 categories with optional content sniffing, rename patterns, ZIP/TAR.GZ archiving, dry-run previews and transactional --undo.",
      },
      ecommerce: {
        title: "Modern Ecommerce",
        desc: "Problem: heavy storefront stacks are slow to deploy and maintain. Solution: single-binary Rust storefront with SQLite, embedded templates, admin panel, dark/light theme and EN/PL i18n. Result: an ultra-lightweight shop with orders, stock and PBKDF2 admin auth.",
      },
      portfolio: {
        title: "Developer Portfolio",
        desc: "Problem: generic templates hide real engineering work. Solution: a fast Next.js portfolio with clear case studies and a contact flow. Result: a credible client-facing presence.",
      },
      modbot: {
        title: "ModerationBot",
        desc: "Problem: manual Discord moderation does not scale. Solution: Rust + Serenity bot with case-numbered /ban, /warn and /purge, AutoMod rules, verification, tickets and SQLite persistence. Result: a self-hostable moderation suite with modlog embeds and an optional Slint desktop manager.",
      },
      webhook: {
        title: "DealScraper Webhook",
        desc: "Problem: scattered deal data is hard to track. Solution: FastAPI and Playwright scraper delivering parsed payloads via Discord webhooks. Result: automated alerts, with compatibility varying by target site.",
      },
      taskflow: {
        title: "TaskFlow Manager",
        desc: "Problem: teams need a simple shared board. Solution: Next.js 16 + PostgreSQL Kanban with drag-and-drop, invite links, threaded comments, SSE live sync and EN/PL auth flow. Result: a complete, built task manager ready for teams.",
      },
    },
  },
  mockups: {
    chromeEcommerce: "modern-ecommerce · storefront",
    storeTheme: "Theme",
    storeLang: "EN / PL",
    storeCart: "Cart · 2",
    storeProducts: "New arrivals",
    storeSale: "Sale",
    storeAdmin: "Admin panel",
    chromeDiscord: "ModerationBot · discord",
    autoModActive: "AutoMod enabled",
    log: "Modlog",
    modBotName: "ModerationBot",
    modEmbedTag: "case #0142",
    modBan: "/ban @user — raid",
    modWarn: "/warn @user — spam + caps",
    modPurge: "/purge 50 — #general",
    modStorage: "SQLite · no external services",
    modCase: "modlog embed",
    chromeKanban: "taskflow · kanban",
    kanbanTodo: "Todo",
    kanbanDoing: "Doing",
    kanbanDone: "Done",
    kanbanLive: "Live sync",
    kanbanCollaborators: "Invite · 4 members",
    priorityHigh: "High",
    priorityMed: "Med",
    priorityLow: "Low",
    chromeScraper: "DealScraper — prototype",
    proxiesLoaded: "[ok] proxies loaded: 12",
    recordsParsed: "[data] 48 records parsed",
    payloadDelivered: "[hook] payload delivered ▸ discord",
    running: "running",
    chromeMusic: "aurora-desktop",
    chromeTurbo: "wayland-mouse-turbo · gtk4",
    turboActive: "evdev grab · uinput",
    turboTrigger: "Trigger",
    turboRate: "Rate",
    turboDelay: "Delay",
    chromeYtplay: "ytplay — cli stream",
    ytplaySearching: "ytsearch8: lofi hip hop",
    ytplayStreaming: "[mpv] streaming 1080p",
    chromeCli: "sift — cli organizer",
    compressing: "compressing…",
    files: {
      one: "file",
      few: "files",
      many: "files",
    },
  },
  contact: {
    eyebrow: "Get In Touch",
    title: "Let's Work Together",
    desc: "Have a project in mind? Whether you need a business website, automation, AI chatbot, scraper or custom web app — let's talk!",
    bookingCta: "Book a call",
    info: {
      email: "Email",
      discord: "Discord",
      responseTime: "Response Time",
      responseValue: "Within 24 hours",
    },
    form: {
      title: "Send a Message",
      desc: "Fill this out and it goes straight to my inbox.",
      badge: "CURRENTLY_SHIPPING",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      typeLabel: "Project Type",
      optional: "Optional",
      typePlaceholder: "Select a project type…",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project, goals, timeline and budget…",
      footerNote: "No spam. No newsletters. Just a reply.",
      submit: "Send Message",
      sending: "Sending...",
      successTitle: "Message sent successfully",
      successDesc:
        "Thanks for reaching out — I'll get back to you within 24 hours. In the meantime, feel free to keep exploring.",
      sendAnother: "Send another",
      errors: {
        nameRequired: "Name is required",
        nameShort: "Name must be at least 2 characters",
        nameLong: "Name is too long",
        emailRequired: "Email is required",
        emailInvalid: "Enter a valid email",
        messageRequired: "Message is required",
        messageShort: "Please add a bit more detail",
        messageLong: "Message is too long (max 3000 characters)",
        notConfiguredPrefix: "Contact form is not configured. Please email ",
        notConfiguredSuffix: " directly.",
        serverError:
          "Something went wrong while sending your message. Please try again in a moment.",
        networkError:
          "Could not reach the server. Check your connection and try again — or email me directly.",
      },
    },
    card: {
      online: "Online",
      title: "Quick Response",
      desc: "I usually aim to reply within 24 hours. Whether you need a website, automation, or custom web app, I'm here to help bring your ideas to life.",
      ownerLabel: "Owner",
      timezoneLabel: "Timezone",
      timezoneValue: "Flexible / Remote",
      availabilityLabel: "Availability",
      availabilityValue: "Open for freelance",
      replyLabel: "Typical reply",
      replyValue: "Within ~24 hours",
      preferDiscord: "// Prefer Discord?",
      fastest: "Fastest",
    },
  },
  notFound: {
    eyebrow: "// ERROR 404",
    title: "This page drifted off the grid.",
    desc: "The route you're looking for doesn't exist (or hasn't been built yet). Head back home and pick up where you left off.",
    homeButton: "Back home",
    contactButton: "Get in touch",
  },
};

export type Dictionary = typeof en;
