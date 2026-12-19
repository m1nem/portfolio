"use client";

import { motion, useReducedMotion } from "motion/react";
import { SKILL_LEVEL_FILL } from "@/lib/constants";
import { pad2 } from "@/lib/utils";
import type { SkillItem } from "@/types";

const SIZE = 104;
const STROKE = 6;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface RadialProps {
  skill: SkillItem;
  levelLabel: string;
  index: number;
}

export function Radial({ skill, levelLabel, index }: RadialProps) {
  const reduce = useReducedMotion() ?? false;
  const fill = SKILL_LEVEL_FILL[skill.level];
  const offset = CIRCUMFERENCE * (1 - fill / 100);

  return (
    <div className="group flex h-full flex-col items-center border hairline bg-surface p-6 text-center shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
      <div className="relative flex h-[104px] w-[104px] items-center justify-center">
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--line)"
            strokeOpacity="0.1"
            strokeWidth={STROKE}
          />
          <motion.circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--acid)"
            strokeWidth={STROKE}
            strokeLinecap="butt"
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: reduce ? offset : CIRCUMFERENCE }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, amount: 0.35 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.9, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }
            }
          />
        </svg>
        <div className="absolute flex flex-col items-center gap-1" aria-hidden="true">
          <span className="h-1 w-1 rounded-full bg-acid" />
          <span className="font-mono text-[11px] tracking-[0.18em] text-fg-muted">
            {pad2(index + 1)}
          </span>
        </div>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-fg">
        {skill.label}
      </h3>
      <span className="mt-2 inline-flex border border-acid/25 bg-acid/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
        {levelLabel}
      </span>
      <p className="mt-3 text-xs leading-relaxed text-fg-body">{skill.note}</p>
    </div>
  );
}
