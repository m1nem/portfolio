import type { Dictionary } from "@/lib/i18n";
import type { ValueItem } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeader";

interface CoreValuesProps {
  copy: Pick<Dictionary["about"]["coreValues"], "eyebrow" | "headingLine1" | "headingLine2">;
  items: ValueItem[];
}

export function CoreValues({ copy, items }: CoreValuesProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-fg">
              {copy.headingLine1}
              <br />
              <span className="text-acid">{copy.headingLine2}</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="group h-full border hairline bg-surface p-6 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="text-acid transition-transform duration-300 group-hover:scale-110"
                  />
                  <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-body">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
