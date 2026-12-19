import { Box, Cpu, Network } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { LearningItem, SkillItem } from "@/types";

export function getRadialSkills(copy: Dictionary["skills"]["radial"]): SkillItem[] {
  return [
    { label: "HTML", level: "core", note: copy.html },
    { label: "CSS", level: "core", note: copy.css },
    { label: "JavaScript", level: "comfortable", note: copy.js },
    { label: "React", level: "comfortable", note: copy.react },
  ];
}

export function getBarSkills(copy: Dictionary["skills"]["bars"]): SkillItem[] {
  return [
    { ...copy.nextjs, level: "comfortable" },
    { ...copy.ts, level: "comfortable" },
    { ...copy.python, level: "working" },
    { ...copy.db, level: "working" },
  ];
}

export function getLearningItems(
  items: Dictionary["skills"]["levelingUp"]["items"],
): LearningItem[] {
  return [
    { icon: Cpu, ...items.ai },
    { icon: Box, ...items.webgl },
    { icon: Network, ...items.system },
  ];
}
