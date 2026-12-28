import type { Dictionary } from "@/lib/i18n";
import type { AuroraRelease } from "@/lib/releases";
import type { Project, ProjectCategory } from "@/types";

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Web",
  "Bots",
  "Automation",
  "Desktop",
  "Tools",
];

export function getProjects(
  items: Dictionary["projects"]["items"],
  release: AuroraRelease,
): Project[] {
  return [
    {
      ...items.ecommerce,
      tech: ["Rust", "SQLite", "tiny_http", "Vanilla JS"],
      category: "Web",
      status: "Built",
      mock: "ecommerce",
      group: "business",
      github: "https://github.com/m1nem/modern-ecommerce",
    },
    {
      ...items.portfolio,
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      category: "Web",
      status: "Built",
      mock: "portfolio",
      group: "business",
      github: "https://github.com/m1nem/portfolio",
    },
    {
      ...items.modbot,
      tech: ["Rust", "Serenity 0.12.5", "SQLite", "Slint GUI"],
      category: "Bots",
      status: "Built",
      mock: "discord",
      group: "business",
      github: "https://github.com/m1nem/ModerationBot",
    },
    {
      ...items.webhook,
      tech: ["Python", "FastAPI", "Playwright", "Webhooks"],
      category: "Automation",
      status: "Prototype",
      mock: "scraper",
      group: "business",
      github: "https://github.com/m1nem/DealScraper",
    },
    {
      ...items.taskflow,
      tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      category: "Web",
      status: "Built",
      mock: "kanban",
      group: "business",
      github: "https://github.com/m1nem/task-app",
    },
    {
      ...items.aurora,
      tech: ["Tauri v2", "Rust", "React", "TypeScript"],
      category: "Desktop",
      status: "Built",
      mock: "music",
      github: release.releaseUrl,
      featured: true,
      group: "lab",
    },
    {
      ...items.waylandMouseTurbo,
      tech: ["Python", "GTK4", "evdev", "uinput"],
      category: "Desktop",
      status: "Built",
      mock: "turbo",
      github: "https://github.com/m1nem/wayland-mouse-turbo",
      group: "lab",
    },
    {
      ...items.ytplay,
      tech: ["C", "C99", "mpv", "yt-dlp"],
      category: "Tools",
      status: "Built",
      mock: "ytplay",
      github: "https://github.com/m1nem/ytplay",
      group: "lab",
    },
    {
      ...items.sift,
      tech: ["Python", "Click", "Rich", "Pillow"],
      category: "Tools",
      status: "Built",
      mock: "cli",
      github: "https://github.com/m1nem/sift",
      group: "lab",
    },
  ];
}

export function getProjectCategories(
  projects: Project[],
): readonly ("All" | ProjectCategory)[] {
  const present = new Set(projects.map((project) => project.category));
  return [
    "All",
    ...PROJECT_CATEGORIES.filter(
      (category): category is ProjectCategory => category !== "All" && present.has(category),
    ),
  ];
}
