"use client";

import { motion, useReducedMotion } from "motion/react";
import { SKILL_LEVEL_FILL } from "@/lib/constants";
import type { SkillItem } from "@/types";

interface SkillBarProps {
  skill: SkillItem;
  levelLabel: string;
  index: number;
}

export function SkillBar({ skill, levelLabel, index }: SkillBarProps) {
  const reduce = useReducedMotion() ?? false;
  const scale = SKILL_LEVEL_FILL[skill.level] / 100;

  return (
    <div className="group border hairline bg-surface p-5 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
      <div className="flex items-center justify-between gap-3">
        <span className="font-display text-base font-semibold tracking-tight text-fg">
          {skill.label}
        </span>
        <span className="inline-flex border border-acid/25 bg-acid/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
          {levelLabel}
        </span>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden bg-line/10" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-acid"
          initial={{ scaleX: reduce ? scale : 0 }}
          whileInView={{ scaleX: scale }}
          viewport={{ once: true, amount: 0.35 }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 0.85, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>

      <p className="mt-3 font-mono text-[11px] text-fg-muted">{skill.note}</p>
    </div>
  );
}
