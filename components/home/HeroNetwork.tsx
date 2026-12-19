"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/lib/i18n";
import { StatusDot } from "@/components/ui/Badge";

const NODES = [
  { id: "core", x: 160, y: 160, r: 7, primary: true },
  { id: "web", x: 74, y: 88, r: 4.5, primary: false },
  { id: "ai", x: 252, y: 82, r: 4.5, primary: false },
  { id: "bot", x: 266, y: 186, r: 4, primary: false },
  { id: "db", x: 196, y: 258, r: 4.5, primary: false },
  { id: "ui", x: 64, y: 214, r: 4, primary: false },
] as const;

const EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 1],
] as const;

export function HeroNetwork({ labels }: { labels: Dictionary["home"]["network"] }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;

    const apply = () => {
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      raf = 0;
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const ny = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      tx = nx * 14;
      ty = ny * 14;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative border hairline bg-surface p-5 shadow-card sm:p-6">
      <div className="tech-grid-sm pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative flex items-center justify-between border-b hairline pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
        <span className="flex items-center gap-2 text-fg-muted">
          <StatusDot />
          <span>{labels.statusLabel}</span>
        </span>
        <span className="text-acid">{labels.statusValue}</span>
      </div>

      <div ref={stageRef} className="relative mx-auto my-4 aspect-square w-full max-w-[320px] will-change-transform">
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          <circle
            cx="160"
            cy="160"
            r="128"
            fill="none"
            stroke="var(--line)"
            strokeOpacity="0.09"
            strokeDasharray="3 7"
            className="origin-center [transform-box:fill-box] spin-slow"
          />
          <circle
            cx="160"
            cy="160"
            r="88"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.24"
            strokeDasharray="18 12"
            className="origin-center [transform-box:fill-box] spin-slow-rev"
          />
          <circle
            cx="160"
            cy="160"
            r="46"
            fill="none"
            stroke="var(--line)"
            strokeOpacity="0.1"
            className="origin-center [transform-box:fill-box] ping-slow"
          />

          {EDGES.map(([a, b], i) => {
            const from = NODES[a];
            const to = NODES[b];
            const isPrimary = a === 0;
            return (
              <line
                key={i}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isPrimary ? "var(--acid)" : "var(--line)"}
                strokeOpacity={isPrimary ? "0.42" : "0.14"}
                strokeWidth={isPrimary ? "1.2" : "1"}
                strokeDasharray={isPrimary ? "4 6" : undefined}
                className={isPrimary ? "flowline" : undefined}
              />
            );
          })}

          {NODES.map((node) => (
            <g key={node.id}>
              {node.primary && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="16"
                  fill="none"
                  stroke="var(--acid)"
                  strokeOpacity="0.45"
                  className="origin-[160px_160px] ping-slow"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.primary ? node.r + 3 : node.r + 2}
                fill="var(--panel)"
                stroke={node.primary ? "var(--acid)" : "var(--line)"}
                strokeOpacity={node.primary ? "0.85" : "0.24"}
                strokeWidth="1.2"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={node.primary ? 3.5 : 2}
                fill="var(--acid)"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="relative flex items-center justify-between border-t hairline pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
        <span>{labels.nodesLabel}</span>
        <span className="text-fg-strong">0{NODES.length} / ACTIVE</span>
      </div>
    </div>
  );
}
