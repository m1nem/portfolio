import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECT_CATEGORIES, getProjects } from "@/data/projects";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.projects.title,
    description: dict.meta.projects.description,
  };
}

export default async function ProjectsPage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);
  const { projects } = dict;

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow={projects.eyebrow}
          title={projects.title}
          desc={projects.desc}
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
        <ProjectGrid
          projects={getProjects(projects.items)}
          categories={PROJECT_CATEGORIES}
          copy={{
            filterAria: projects.filterAria,
            results: projects.results,
            categories: projects.categories,
            statuses: projects.statuses,
            featuredLabel: projects.featuredLabel,
            sourceCode: projects.sourceCode,
          }}
          mockups={dict.mockups}
          locale={locale}
        />
      </section>

      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.projects} />
    </>
  );
}
