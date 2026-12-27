import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getProjectCategories, getProjects } from "@/data/projects";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import { getAuroraRelease } from "@/lib/releases";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.projects.title,
    description: dict.meta.projects.description,
  };
}

export default async function ProjectsPage() {
  const [locale, release] = await Promise.all([getLocale(), getAuroraRelease()]);
  const dict = getDictionary(locale);
  const { projects } = dict;
  const allProjects = getProjects(projects.items, release);
  const groups = [
    {
      id: "business" as const,
      projects: allProjects.filter((project) => project.group === "business"),
      copy: projects.groups.business,
    },
    {
      id: "lab" as const,
      projects: allProjects.filter((project) => project.group === "lab"),
      copy: projects.groups.lab,
    },
  ];
  const gridCopy = {
    filterAria: projects.filterAria,
    results: projects.results,
    categories: projects.categories,
    statuses: projects.statuses,
    featuredLabel: projects.featuredLabel,
    sourceCode: projects.sourceCode,
  };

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

      {groups.map((group) => (
        <section
          key={group.id}
          className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20"
        >
          <SectionHeader
            as="h2"
            eyebrow={group.copy.eyebrow}
            title={group.copy.title}
            desc={group.copy.desc}
          />
          <div className="mt-10">
            <ProjectGrid
              projects={group.projects}
              categories={getProjectCategories(group.projects)}
              copy={gridCopy}
              mockups={dict.mockups}
              locale={locale}
              auroraVersion={release.version}
              gridId={group.id}
            />
          </div>
        </section>
      ))}

      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.projects} />
    </>
  );
}
