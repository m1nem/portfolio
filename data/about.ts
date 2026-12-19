import { Bot, Compass, Database, Globe, Palette, Sparkles, Target, Users } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { BuildItem, StatItem, TerminalLine, TimelineEntry, ValueItem } from "@/types";

export function getAboutStats(stats: Dictionary["about"]["stats"]): StatItem[] {
  return [
    { kind: "value", value: 17, label: stats.age },
    { kind: "value", value: 10, suffix: "+", label: stats.projects },
    { kind: "text", text: "Next.js", label: stats.stack },
    { kind: "text", text: stats.goalValue, label: stats.goal },
  ];
}

export function getTerminalLines(terminal: Dictionary["about"]["terminal"]): TerminalLine[] {
  return [
    { kind: "cmd", text: "whoami" },
    { kind: "out", text: terminal.whoami },
    { kind: "cmd", text: "cat mission.txt" },
    { kind: "out", text: terminal.mission1 },
    { kind: "out", text: terminal.mission2 },
    { kind: "cmd", text: "echo $STACK" },
    { kind: "acid", text: "Next.js · React · TypeScript · Python · PostgreSQL" },
    { kind: "cmd", text: "status --availability" },
    { kind: "ok", text: terminal.availability },
  ];
}

export function getWhatIBuild(items: Dictionary["about"]["whatIBuild"]["items"]): BuildItem[] {
  return [
    { icon: Globe, ...items.web },
    { icon: Bot, ...items.bots },
    { icon: Database, ...items.data },
    { icon: Palette, ...items.ui },
  ];
}

export function getCoreValues(items: Dictionary["about"]["coreValues"]["items"]): ValueItem[] {
  return [
    { icon: Compass, ...items.curiosity },
    { icon: Sparkles, ...items.quality },
    { icon: Users, ...items.user },
    { icon: Target, ...items.goal },
  ];
}

export function getTimeline(items: Dictionary["about"]["timeline"]["items"]): TimelineEntry[] {
  return [
    { year: items.start.badge, title: items.start.title, desc: items.start.desc },
    { year: items.building.badge, title: items.building.title, desc: items.building.desc },
    { year: items.now.badge, title: items.now.title, desc: items.now.desc },
    { year: items.next.badge, title: items.next.title, desc: items.next.desc },
  ];
}

export const TECH_STACK: readonly string[] = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Motion",
  "Node.js",
  "Python",
  "discord.py",
  "FastAPI",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "Three.js",
  "Docker",
  "Git",
];
