import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface TechTickerProps {
  eyebrow: string;
  title: string;
  items: readonly string[];
}

export function TechTicker({ eyebrow, title, items }: TechTickerProps) {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} />
      </div>

      <Reveal delay={0.1} className="mt-12">
        <div className="marquee-wrap relative overflow-hidden border-y hairline bg-surface py-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20"
            style={{ background: "linear-gradient(to right, var(--ink), transparent)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20"
            style={{ background: "linear-gradient(to left, var(--ink), transparent)" }}
          />

          <div className="marquee-track flex w-max items-center">
            <div className="flex items-center gap-8 pr-8">
              {items.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-fg-body"
                >
                  <span className="h-1 w-1 rounded-full bg-acid" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-8 pr-8" aria-hidden="true">
              {items.map((tech) => (
                <span
                  key={`dup-${tech}`}
                  className="inline-flex items-center gap-3 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-fg-body"
                >
                  <span className="h-1 w-1 rounded-full bg-acid" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
