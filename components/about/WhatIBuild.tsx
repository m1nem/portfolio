import type { BuildItem } from "@/types";
import { pad2 } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeader";

interface WhatIBuildProps {
  eyebrow: string;
  items: BuildItem[];
}

export function WhatIBuild({ eyebrow, items }: WhatIBuildProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="group flex h-full flex-col justify-between gap-6 border hairline bg-surface p-6 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center border hairline bg-tint/[0.02] text-acid transition-colors duration-300 group-hover:border-acid/40 group-hover:bg-acid/[0.08]">
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                    {pad2(i + 1)}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-fg-body">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
