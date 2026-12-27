"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const SLOT_CLASS =
  "h-[1.25em] min-h-[1.25em] whitespace-nowrap pb-[0.1em] leading-[1.15] text-acid";

export function RotatingWord({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduce || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduce, words.length]);

  const word = words[index % words.length] ?? "";

  if (reduce) {
    return <span className={cn("block", SLOT_CLASS)}>{word}</span>;
  }

  return (
    <span
      className={cn(
        "relative inline-grid overflow-y-hidden align-bottom",
        SLOT_CLASS,
      )}
    >
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          initial={{ opacity: 0, y: "35%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-35%" }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="[grid-area:1/1] whitespace-nowrap"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
