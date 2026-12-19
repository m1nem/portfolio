<div align="center">

  <img src="./app/icon.svg" alt="m1nem portfolio logo" width="68" height="68" />

  <h1>m1nem — Portfolio</h1>

  <p>
    Personal developer portfolio focused on <strong>Full-Stack Development</strong>, <strong>AI / ML</strong>, and <strong>WebGL</strong>.<br />
    Built with Next.js App Router, TypeScript, Motion, and full <strong>EN / PL</strong> localization.
  </p>

  <p>
    <a href="https://github.com/m1nem/portfolio">
      <img src="https://img.shields.io/github/last-commit/m1nem/portfolio?style=for-the-badge&color=a3e635&labelColor=111111" alt="Last commit" />
    </a>
    <a href="https://github.com/m1nem/portfolio/stargazers">
      <img src="https://img.shields.io/github/stars/m1nem/portfolio?style=for-the-badge&color=a3e635&labelColor=111111" alt="GitHub stars" />
    </a>
    <a href="https://github.com/m1nem/portfolio">
      <img src="https://img.shields.io/github/repo-size/m1nem/portfolio?style=for-the-badge&color=a3e635&labelColor=111111" alt="Repo size" />
    </a>
  </p>

  <p>
    <a href="https://m1nem.vercel.app">
      <img src="https://img.shields.io/badge/Live_Demo-Visit_Site-a3e635?style=for-the-badge&logo=vercel&logoColor=111111" alt="Live Demo" />
    </a>
    <a href="https://ko-fi.com/m1nem">
      <img src="https://img.shields.io/badge/Ko--fi-Support_Me-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Support on Ko-fi" />
    </a>
    <a href="https://github.com/m1nem">
      <img src="https://img.shields.io/badge/GitHub-m1nem-111111?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Profile" />
    </a>
  </p>

</div>

<p align="center">
  <img src="./public/preview.png" alt="Portfolio Preview" width="100%" />
</p>

## ✨ Features

- 🌍 **Bilingual (EN / PL)** — Custom i18n dictionary layer (`lib/i18n/`) with server and client support.
- 🌗 **Theme Toggle** — Light/dark/system switching with segmented, cycle, and labeled variants.
- ⚡ **Motion & Micro-interactions** — Smooth page transitions, scroll progress bar, cursor glow, magnetic buttons, reveal animations, rotating hero headlines, and an interactive hero network visual.
- 📱 **Responsive & Accessible** — Mobile navigation drawer (`Escape` close, focus-friendly), skip-to-content link, semantic landmarks, and full ARIA labels.
- 🔍 **SEO Ready** — Auto-generated `robots.txt`, `sitemap.xml`, custom `404` page, and SVG site icon.
- 🧩 **Modular Architecture** — Centralized configuration (`lib/config.ts`), typed content modules (`data/`), and reusable UI primitives (`components/ui/`).
- ☕ **Ko-fi Integration** — Built-in custom Ko-fi icon component linked across the Navbar, Hero, and Footer.
- ✉️ **Contact & Newsletter** — Contact form, quick response card, and footer newsletter input with email validation.

## 🗺️ Pages

| Route | Description |
| :--- | :--- |
| `/` | Hero with interactive network, rotating word, capabilities, featured work, and final CTA |
| `/about` | Bio, terminal panel, core values, timeline, tech ticker, and what I build |
| `/projects` | Filterable project showcase grid with mockups |
| `/services` | Service offerings rendered via modular service cards |
| `/skills` | Radial indicators and animated skill bars |
| `/contact` | Contact form and quick response info card |

## 🛠️ Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,nodejs,vercel,git&theme=dark" alt="Tech Stack Icons" />
</p>

| Category | Tools |
| :--- | :--- |
| **Framework** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) (App Router) |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **UI Library** | ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) + PostCSS |
| **Animations** | ![Motion](https://img.shields.io/badge/Motion-111111?style=flat-square&logo=framer&logoColor=white) (`motion/react`) |
| **Icons** | `lucide-react` + custom inline SVGs (`BrandMark`, `KofiIcon`) |
| **Linting** | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat-square&logo=eslint&logoColor=white) |
| **Deployment** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

## 📁 Project Structure

```text
.
├── app/                      # Next.js App Router pages, layout, SEO & global styles
│   ├── about/
│   ├── contact/
│   ├── projects/
│   ├── services/
│   ├── skills/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── about/                # CoreValues, TechTicker, TerminalPanel, Timeline, WhatIBuild
│   ├── contact/              # ContactForm, QuickResponseCard
│   ├── effects/              # CursorGlow, ScrollProgress
│   ├── home/                 # Hero, HeroNetwork, RotatingWord, Capabilities, FeaturedWork, FinalCTA
│   ├── layout/               # Navbar, Footer, ThemeToggle, PageTransition
│   ├── mockups/              # Device/UI preview mockups
│   ├── projects/             # ProjectGrid
│   ├── services/             # ServiceCard
│   ├── skills/               # Radial, SkillBar
│   └── ui/                   # Badge, BrandMark, Button, KofiIcon, Magnetic, Reveal, SectionHeader, Stat, TechBadge
├── data/                     # Static content definitions (projects, skills, services, navigation, etc.)
├── lib/
│   ├── i18n/                 # en.ts, pl.ts, index.ts, server.ts
│   ├── config.ts             # Site metadata, email, and social links
│   ├── constants.ts
│   ├── theme.ts
│   └── utils.ts
├── types/                    # Shared TypeScript interfaces
├── .env.example              # Environment variable template
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **npm**

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/m1nem/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint checks |

## ⚙️ Customization

- **Site identity & links:** Update name, email, and social URLs (including GitHub, Discord, X, and Ko-fi) in `lib/config.ts`.
- **Translations:** Edit copy and ARIA labels in `lib/i18n/en.ts` and `lib/i18n/pl.ts`.
- **Portfolio content:** Update projects, services, skills, timeline, and navigation under `data/`.
- **Environment variables:** Never commit `.env.local` — define production variables directly in your Vercel project settings.

## ☁️ Deployment

1. Push the repository to GitHub (or your private deployment mirror).
2. Import the repository into [Vercel](https://vercel.com/).
3. Add all variables listed in `.env.example` under **Project Settings → Environment Variables**.
4. Deploy — Vercel automatically detects Next.js and runs `npm run build`.

## ☕ Support

If you find this project helpful or enjoy my work, consider buying me a coffee:

<a href="https://ko-fi.com/m1nem">
  <img src="https://img.shields.io/badge/Support_on_Ko--fi-ko--fi.com%2Fm1nem-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white" alt="Support m1nem on Ko-fi" />
</a>

---

<div align="center">
  Built with ❤️ by <a href="https://github.com/m1nem"><strong>m1nem</strong></a>
</div>
