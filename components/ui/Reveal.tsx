"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  y?: number;
  delay?: number;
  className?: string;
}

export function Reveal({ children, y = 22, delay = 0, className }: RevealProps) {
  const reduce = useReducedMotion() ?? false;

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.68, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}