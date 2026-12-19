"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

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
    return <span className="text-acid">{word}</span>;
  }

  return (
    <span className="relative inline-flex min-h-[1.1em] overflow-hidden align-bottom text-acid">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ opacity: 0, y: "55%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-55%" }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
