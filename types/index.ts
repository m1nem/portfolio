import type { LucideIcon } from "lucide-react";
import type { PROJECT_TYPES } from "@/data/services";

export type ProjectType = (typeof PROJECT_TYPES)[number];

export interface NavItem {
  label: string;
  href: string;
}

export interface TerminalLine {
  kind: "cmd" | "out" | "acid" | "ok";
  text: string;
}

export type StatItem =
  | { kind: "value"; value: number; suffix?: string; label: string }
  | { kind: "text"; text: string; label: string };

export interface Capability {
  n: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  span: string;
}

export interface FeaturedProject {
  n: string;
  title: string;
  desc: string;
  stats: { v: string; l: string }[];
  tech: string[];
  mock: MockKind;
  flip: boolean;
  github?: string;
}

export type MockKind =
  | "music"
  | "turbo"
  | "ytplay"
  | "cli"
  | "ecommerce"
  | "portfolio"
  | "discord"
  | "scraper"
  | "kanban";

export type SkillLevel = "core" | "comfortable" | "working" | "learning";

export interface SkillItem {
  label: string;
  level: SkillLevel;
  note: string;
}

export interface LearningItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ServiceItem {
  price: string;
  title: string;
  desc: string;
  includes: string[];
  preset: ProjectType;
  featured?: boolean;
}

export interface IncludedItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export type ProjectStatus = "Built" | "Prototype" | "In Development" | "Coming Soon";

export type ProjectCategory = "Web" | "Bots" | "Automation" | "Desktop" | "Tools";

export type ProjectGroup = "business" | "lab";

export interface Project {
  title: string;
  desc: string;
  tech: string[];
  category: ProjectCategory;
  group: ProjectGroup;
  status: ProjectStatus;
  mock: MockKind;
  github?: string;
  featured?: boolean;
}

export interface BuildItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ValueItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  desc: string;
}

export type SubmitStatus = "idle" | "success" | "error";
