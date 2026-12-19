import type { ReactNode } from "react";

export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center border border-line/10 bg-tint/[0.02] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-body transition-colors duration-300 group-hover:border-line/20 group-hover:text-fg-strong">
      {children}
    </span>
  );
}
