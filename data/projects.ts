import type { Dictionary } from "@/lib/i18n";
import type { Project, ProjectCategory } from "@/types";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Bots",
  "Automation",
  "Desktop",
  "Tools",
];

export function getProjects(items: Dictionary["projects"]["items"]): Project[] {
  return [
    {
      ...items.aurora,
      tech: ["Tauri v2", "Rust", "React", "TypeScript"],
      category: "Desktop",
      status: "Built",
      mock: "music",
      github: "https://github.com/m1nem/aurora-desktop",
      featured: true,
    },
    {
      ...items.waylandMouseTurbo,
      tech: ["Python", "GTK4", "evdev", "uinput"],
      category: "Desktop",
      status: "Built",
      mock: "turbo",
      github: "https://github.com/m1nem/wayland-mouse-turbo",
    },
    {
      ...items.ytplay,
      tech: ["C", "C99", "mpv", "yt-dlp"],
      category: "Tools",
      status: "Built",
      mock: "ytplay",
      github: "https://github.com/m1nem/ytplay",
    },
    {
      ...items.sift,
      tech: ["Python", "Click", "Rich", "Pillow"],
      category: "Tools",
      status: "Built",
      mock: "cli",
      github: "https://github.com/m1nem/sift",
    },
    {
      ...items.ecommerce,
      tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      category: "Web",
      status: "Built",
      mock: "ecommerce",
      github: "https://github.com/m1nem/modern-ecommerce",
    },
    {
      ...items.portfolio,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      category: "Web",
      status: "Built",
      mock: "portfolio",
      github: "https://github.com/m1nem/portfolio",
    },
    {
      ...items.modbot,
      tech: ["Python", "discord.py", "PostgreSQL"],
      category: "Bots",
      status: "Prototype",
      mock: "discord",
      github: "https://github.com/m1nem/ModerationBot",
    },
    {
      ...items.webhook,
      tech: ["Python", "FastAPI", "Playwright", "Webhooks"],
      category: "Automation",
      status: "Prototype",
      mock: "scraper",
      github: "https://github.com/m1nem/DealScraper",
    },
    {
      ...items.taskflow,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      category: "Web",
      status: "Coming Soon",
      mock: "kanban",
    },
  ];
}
