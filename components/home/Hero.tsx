import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { AvailabilityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { HeroNetwork } from "@/components/home/HeroNetwork";
import { RotatingWord } from "@/components/home/RotatingWord";

export function Hero({ home }: { home: Dictionary["home"] }) {
  const pillars = [home.pillars.fullStack, home.pillars.aiMl, home.pillars.webgl];

  return (
    <section className="relative overflow-hidden">
      <div
        className="tech-grid mask-radial pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(ellipse at center, var(--hero-glow), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <AvailabilityBadge
                  label={home.availabilityBadge}
                  meta={home.availabilityQuarter}
                />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
                  {home.buildTag}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-7 font-display text-[clamp(2.25rem,6.4vw,4.6rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-fg">
                <span className="block">{home.heroPrefix}</span>
                <RotatingWord words={home.rotatingWords} />
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-fg-body sm:text-base">
                {home.heroDesc}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Button href="/projects" size="lg" icon={ArrowRight}>
                    {home.viewProjects}
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button href="/contact" variant="secondary" size="lg" icon={ArrowUpRight}>
                    {home.workTogether}
                  </Button>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t hairline pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-muted">
                {pillars.map((pillar) => (
                  <span key={pillar} className="inline-flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-acid" aria-hidden="true" />
                    {pillar}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-5">
            <HeroNetwork labels={home.network} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
