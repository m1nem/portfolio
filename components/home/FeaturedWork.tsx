import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { FeaturedProject } from "@/types";
import { cn } from "@/lib/utils";
import { Mockup } from "@/components/mockups/Mockup";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechBadge } from "@/components/ui/TechBadge";

interface FeaturedWorkProps {
  copy: Pick<
    Dictionary["home"]["featured"],
    "eyebrow" | "title" | "desc" | "allProjects" | "viewCase" | "viewRepo" | "tagLabel"
  >;
  mockups: Dictionary["mockups"];
  projects: FeaturedProject[];
  auroraVersion: string;
}

export function FeaturedWork({ copy, mockups, projects, auroraVersion }: FeaturedWorkProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeader
        eyebrow={copy.eyebrow}
        title={copy.title}
        desc={copy.desc}
        action={
          <Button href="/projects" variant="secondary" icon={ArrowUpRight}>
            {copy.allProjects}
          </Button>
        }
      />

      <div className="mt-14 space-y-12 sm:space-y-16">
        {projects.map((project, i) => (
          <Reveal key={project.n} delay={i * 0.06}>
            <article className="group grid items-center gap-8 border hairline bg-surface p-5 shadow-card transition-colors duration-300 hover:border-acid/25 sm:p-8 lg:grid-cols-12 lg:gap-10">
              <div className={cn("lg:col-span-6", project.flip && "lg:order-2")}>
                <Mockup kind={project.mock} labels={mockups} auroraVersion={auroraVersion} />
              </div>

              <div className={cn("flex flex-col justify-between gap-6 lg:col-span-6", project.flip && "lg:order-1")}>
                <div>
                  <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]">
                    <span className="text-acid">{project.n}</span>
                    <span className="h-px w-5 bg-line/15" aria-hidden="true" />
                    <span className="text-fg-subtle">{copy.tagLabel}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg sm:text-[1.75rem]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-body sm:text-[15px]">
                    {project.desc}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4 border-y hairline py-4">
                    {project.stats.map((stat) => (
                      <div key={stat.l}>
                        <div className="font-display text-sm font-semibold text-fg sm:text-base">
                          {stat.v}
                        </div>
                        <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-fg-subtle">
                          {stat.l}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    href="/projects"
                    className="link-underline group/link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-acid"
                  >
                    <span>{copy.viewCase}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                    />
                  </Link>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline group/repo inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg"
                    >
                      <span>{copy.viewRepo}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
