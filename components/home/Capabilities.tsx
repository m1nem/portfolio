import type { Dictionary } from "@/lib/i18n";
import type { Capability } from "@/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";

interface CapabilitiesProps {
  copy: Pick<Dictionary["home"]["capabilities"], "eyebrow" | "title" | "desc">;
  items: Capability[];
}

export function Capabilities({ copy, items }: CapabilitiesProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeader eyebrow={copy.eyebrow} title={copy.title} desc={copy.desc} />

      <div className="mt-12 grid grid-cols-1 gap-px border hairline bg-tint/[0.06] md:grid-cols-2 lg:grid-cols-6">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.n}
              delay={i * 0.05}
              className={cn(
                "group relative flex flex-col justify-between gap-8 bg-surface p-6 transition-colors duration-300 hover:bg-surface-hover sm:p-7",
                item.span,
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-10 w-10 place-items-center border hairline bg-tint/[0.02] text-acid transition-colors duration-300 group-hover:border-acid/40 group-hover:bg-acid/[0.08]">
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                  {item.n}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-body">{item.desc}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <TechBadge key={tag}>{tag}</TechBadge>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
