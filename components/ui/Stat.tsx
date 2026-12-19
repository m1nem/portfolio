"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn, pad2 } from "@/lib/utils";
import type { StatItem } from "@/types";

function Counter({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let started = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(value * eased);
          if (t < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [value, duration, reduce]);

  return <span ref={ref}>{Math.round(reduce ? value : display)}</span>;
}

function StatBlock({ stat, index, total }: { stat: StatItem; index: number; total: number }) {
  const borderCls = cn(
    "hairline",
    index % 2 === 0 && "border-r",
    index < total - 2 && "border-b lg:border-b-0",
    index < total - 1 ? "lg:border-r" : "lg:border-r-0",
  );
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between gap-4 px-5 py-7 transition-colors duration-500 hover:bg-tint/[0.02] sm:px-7 sm:py-9",
        borderCls,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-fg-subtle">
          {pad2(index + 1)}
        </span>
        <span
          className="h-px w-6 bg-line/10 transition-all duration-500 group-hover:w-10 group-hover:bg-acid/60"
          aria-hidden="true"
        />
      </div>
      <div>
        <div className="font-display text-[clamp(1.7rem,4vw,2.5rem)] font-semibold leading-none tracking-tight text-fg">
          {stat.kind === "text" ? (
            <span>{stat.text}</span>
          ) : (
            <>
              <Counter value={stat.value} />
              {stat.suffix && <span className="text-acid">{stat.suffix}</span>}
            </>
          )}
        </div>
        <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
          {stat.label}
        </div>
      </div>
    </div>
  );
}

export function StatGrid({ stats }: { stats: StatItem[] }) {
  return (
    <div className="border-y hairline">
      <div className="grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <StatBlock key={s.label} stat={s} index={i} total={stats.length} />
        ))}
      </div>
    </div>
  );
}
