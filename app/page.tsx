import { Hero } from "@/components/home/Hero";
import { Capabilities } from "@/components/home/Capabilities";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { FinalCTA } from "@/components/home/FinalCTA";
import { StatGrid } from "@/components/ui/Stat";
import { getCapabilities, getFeaturedProjects, getHomeStats } from "@/data/home";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  return (
    <>
      <Hero home={dict.home} />
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <StatGrid stats={getHomeStats(dict.home.stats)} />
      </section>
      <Capabilities
        copy={dict.home.capabilities}
        items={getCapabilities(dict.home.capabilities.items)}
      />
      <FeaturedWork
        copy={dict.home.featured}
        mockups={dict.mockups}
        projects={getFeaturedProjects(dict.home.featured.items)}
      />
      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.home} />
    </>
  );
}
