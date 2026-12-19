import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeader";

interface FinalCTAProps {
  eyebrow: string;
  heading: string;
  text: string;
  button: string;
}

export function FinalCTA({ eyebrow, heading, text, button }: FinalCTAProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pb-32">
      <Reveal>
        <div className="relative overflow-hidden border hairline bg-surface px-6 py-14 shadow-card sm:px-12 sm:py-20">
          <div
            className="tech-grid-sm mask-radial pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full blur-3xl"
            style={{
              background: "radial-gradient(circle, var(--hero-glow), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-fg">
                {heading}
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-fg-body">{text}</p>
            </div>

            <div className="shrink-0">
              <Magnetic>
                <Button href="/contact" size="lg" icon={ArrowUpRight}>
                  {button}
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
