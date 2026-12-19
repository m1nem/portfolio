import type { TimelineEntry } from "@/types";
import { pad2 } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TimelineProps {
  eyebrow: string;
  title: string;
  entries: TimelineEntry[];
}

export function Timeline({ eyebrow, title, entries }: TimelineProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeader eyebrow={eyebrow} title={title} />

      <ol className="relative mt-12 space-y-6 border-l hairline pl-6 sm:ml-2 sm:pl-9">
        {entries.map((entry, i) => (
          <li key={entry.year} className="group relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-7 z-10 h-2.5 w-2.5 rounded-full border border-acid/60 bg-ink transition-colors duration-300 group-hover:bg-acid sm:-left-[41px]"
            />
            <Reveal delay={i * 0.06}>
              <div className="border hairline bg-surface p-6 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex border border-acid/25 bg-acid/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-acid">
                    {entry.year}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
                    {pad2(i + 1)}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-fg">
                  {entry.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-body">{entry.desc}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
