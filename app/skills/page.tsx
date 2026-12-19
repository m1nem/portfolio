import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Radial } from "@/components/skills/Radial";
import { SkillBar } from "@/components/skills/SkillBar";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, SectionHeader } from "@/components/ui/SectionHeader";
import { getBarSkills, getLearningItems, getRadialSkills } from "@/data/skills";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.skills.title,
    description: dict.meta.skills.description,
  };
}

export default async function SkillsPage() {
  const dict = getDictionary(await getLocale());
  const { skills } = dict;
  const radialSkills = getRadialSkills(skills.radial);
  const barSkills = getBarSkills(skills.bars);
  const learningItems = getLearningItems(skills.levelingUp.items);

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow={skills.eyebrow}
          title={skills.title}
          desc={skills.desc}
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <Reveal>
          <Eyebrow>{skills.sectionCore}</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {radialSkills.map((skill, i) => (
            <Reveal key={skill.label} delay={i * 0.05}>
              <Radial
                skill={skill}
                levelLabel={skills.levels[skill.level]}
                index={i}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{skills.sectionDepth}</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-fg">
                {skills.depthHeadingLine1}
                <br />
                <span className="text-acid">{skills.depthHeadingLine2}</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fg-body">
                {skills.depthDesc}
              </p>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {barSkills.map((skill, i) => (
              <Reveal key={skill.label} delay={i * 0.05}>
                <SkillBar
                  skill={skill}
                  levelLabel={skills.levels[skill.level]}
                  index={i}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeader
          eyebrow={skills.levelingUp.eyebrow}
          title={skills.levelingUp.title}
          desc={skills.levelingUp.desc}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {learningItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="group flex h-full flex-col justify-between gap-6 border hairline bg-surface p-6 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center border hairline bg-tint/[0.02] text-acid transition-colors duration-300 group-hover:border-acid/40 group-hover:bg-acid/[0.08]">
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="inline-flex border border-acid/25 bg-acid/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
                      {skills.levelingUp.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-body">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.skills} />
    </>
  );
}
