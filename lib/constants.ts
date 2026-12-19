import type { SkillLevel } from "@/types";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Purely visual ring/bar fill per level — not a claimed measurement. */
export const SKILL_LEVEL_FILL: Record<SkillLevel, number> = {
  core: 95,
  comfortable: 80,
  working: 65,
  learning: 40,
};
