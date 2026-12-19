import type { Metadata } from "next";
import { CoreValues } from "@/components/about/CoreValues";
import { TechTicker } from "@/components/about/TechTicker";
import { TerminalPanel } from "@/components/about/TerminalPanel";
import { Timeline } from "@/components/about/Timeline";
import { WhatIBuild } from "@/components/about/WhatIBuild";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { StatGrid } from "@/components/ui/Stat";
import {
  TECH_STACK,
  getAboutStats,
  getCoreValues,
  getTerminalLines,
  getTimeline,
  getWhatIBuild,
} from "@/data/about";
import { siteConfig } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.about.title,
    description: dict.meta.about.description,
  };
}

export default async function AboutPage() {
  const dict = getDictionary(await getLocale());
  const { about } = dict;

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
        <SectionHeader as="h1" eyebrow={about.eyebrow} title={about.title} />
        <Reveal delay={0.14}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-fg-body sm:text-[17px]">
            {about.introStart} <span className="font-medium text-fg">{siteConfig.name}</span>,{" "}
            {about.introEnd}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <StatGrid stats={getAboutStats(about.stats)} />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{about.journeyEyebrow}</Eyebrow>
            </Reveal>
            <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-fg-body sm:text-base">
              {about.paragraphs.map((paragraph, i) => (
                <Reveal key={i} delay={0.05 * i}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t hairline pt-8 sm:grid-cols-2">
                {about.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-fg-strong">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <TerminalPanel lines={getTerminalLines(about.terminal)} />
          </Reveal>
        </div>
      </section>

      <WhatIBuild eyebrow={about.whatIBuild.eyebrow} items={getWhatIBuild(about.whatIBuild.items)} />
      <CoreValues copy={about.coreValues} items={getCoreValues(about.coreValues.items)} />
      <Timeline
        eyebrow={about.timeline.eyebrow}
        title={about.timeline.title}
        entries={getTimeline(about.timeline.items)}
      />
      <TechTicker
        eyebrow={about.techArsenal.eyebrow}
        title={about.techArsenal.title}
        items={TECH_STACK}
      />
      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.about} />
    </>
  );
}
