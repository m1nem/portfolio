import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FinalCTA } from "@/components/home/FinalCTA";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getIncludedItems, getServices } from "@/data/services";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.services.title,
    description: dict.meta.services.description,
  };
}

export default async function ServicesPage() {
  const dict = getDictionary(await getLocale());
  const { services } = dict;
  const serviceList = getServices(services.items);
  const includedList = getIncludedItems(services.included.items);

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow={services.eyebrow}
          title={services.title}
          desc={services.desc}
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceList.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <ServiceCard
                service={service}
                index={i}
                premiumLabel={services.premium}
                requestLabel={services.requestThis}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="mt-6">
          <p className="border hairline bg-surface px-5 py-4 text-sm leading-relaxed text-fg-body">
            {services.reassurance}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHeader
          eyebrow={services.included.eyebrow}
          title={services.included.title}
          desc={services.included.desc}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {includedList.map((item, i) => {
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
                  <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-body">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-6 border hairline bg-surface p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
                {services.unsure.title}
              </h3>
              <p className="mt-2 text-sm text-fg-body">{services.unsure.desc}</p>
            </div>
            <Button href="/contact" variant="secondary" icon={ArrowUpRight} className="shrink-0">
              {services.unsure.button}
            </Button>
          </div>
        </Reveal>
      </section>

      <FinalCTA eyebrow={dict.cta.eyebrow} {...dict.cta.services} />
    </>
  );
}
