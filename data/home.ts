import { Bot, Box, Code2, Cpu, Database, Palette } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { AuroraRelease } from "@/lib/releases";
import type { Capability, FeaturedProject, StatItem } from "@/types";

export function getHomeStats(stats: Dictionary["home"]["stats"]): StatItem[] {
  return [
    { kind: "value", value: 10, suffix: "+", label: stats.projects },
    { kind: "value", value: 3, label: stats.services },
    { kind: "value", value: 100, suffix: "%", label: stats.customCode },
    { kind: "text", text: "PL / EN", label: stats.remote },
  ];
}

export function getCapabilities(items: Dictionary["home"]["capabilities"]["items"]): Capability[] {
  return [
    {
      n: "01",
      icon: Code2,
      ...items.fullstack,
      span: "md:col-span-2 lg:col-span-4",
    },
    {
      n: "02",
      icon: Cpu,
      ...items.ai,
      span: "lg:col-span-2",
    },
    {
      n: "03",
      icon: Bot,
      ...items.discord,
      span: "lg:col-span-2",
    },
    {
      n: "04",
      icon: Palette,
      ...items.ui,
      span: "lg:col-span-4",
    },
    {
      n: "05",
      icon: Database,
      ...items.db,
      span: "lg:col-span-3",
    },
    {
      n: "06",
      icon: Box,
      ...items.webgl,
      span: "lg:col-span-3",
    },
  ];
}

export function getFeaturedProjects(
  items: Dictionary["home"]["featured"]["items"],
  release: AuroraRelease,
): FeaturedProject[] {
  return [
    {
      n: "01",
      ...items.aurora,
      stats: [
        { v: `v${release.version}`, l: items.aurora.stats[0]?.l ?? "Latest" },
        ...items.aurora.stats.slice(1),
      ],
      tech: ["Tauri v2", "Rust", "React", "TypeScript"],
      mock: "music",
      flip: false,
      github: release.releaseUrl,
    },
    {
      n: "02",
      ...items.ecommerce,
      tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      mock: "ecommerce",
      flip: true,
      github: "https://github.com/m1nem/modern-ecommerce",
    },
    {
      n: "03",
      ...items.ytplay,
      tech: ["C", "C99", "mpv", "yt-dlp"],
      mock: "ytplay",
      flip: false,
      github: "https://github.com/m1nem/ytplay",
    },
  ];
}
