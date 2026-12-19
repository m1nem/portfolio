import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-acid",
        className,
      )}
    >
      <span className="h-px w-7 bg-acid/40" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
  className?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  desc,
  className,
  action,
  as: Heading = "h2",
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Reveal delay={0.06}>
            <Heading className="font-display text-[clamp(1.75rem,4.2vw,2.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-fg">
              {title}
            </Heading>
          </Reveal>
          {desc && (
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-body">{desc}</p>
            </Reveal>
          )}
        </div>
        {action && (
          <Reveal delay={0.16} className="shrink-0">
            {action}
          </Reveal>
        )}
      </div>
    </div>
  );
}
