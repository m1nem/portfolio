import type { Metadata } from "next";
import { Clock, Mail, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { QuickResponseCard } from "@/components/contact/QuickResponseCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROJECT_TYPES } from "@/data/services";
import { siteConfig } from "@/lib/config";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";
import type { ProjectType } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const dict = getDictionary(await getLocale());
  return {
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
  };
}

function parseInitialType(raw: string | string[] | undefined): ProjectType | "" {
  if (typeof raw !== "string") return "";
  return (PROJECT_TYPES as readonly string[]).includes(raw) ? (raw as ProjectType) : "";
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [dict, params] = await Promise.all([getLocale().then(getDictionary), searchParams]);
  const { contact, services } = dict;
  const initialType = parseInitialType(params.type);

  const infoItems = [
    {
      icon: Mail,
      label: contact.info.email,
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      external: false,
    },
    {
      icon: MessageSquare,
      label: contact.info.discord,
      value: siteConfig.discordHandle,
      href: siteConfig.social.discord,
      external: true,
    },
    {
      icon: Clock,
      label: contact.info.responseTime,
      value: contact.info.responseValue,
      href: null,
      external: false,
    },
  ];

  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
        <SectionHeader
          as="h1"
          eyebrow={contact.eyebrow}
          title={contact.title}
          desc={contact.desc}
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        {siteConfig.bookingUrl && (
          <div className="pb-6">
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border border-acid/40 bg-acid/[0.08] px-5 py-2.5 text-sm font-medium text-acid transition-colors hover:bg-acid/[0.14]"
            >
              {contact.bookingCta}
            </a>
          </div>
        )}

        <div className="grid gap-4 pb-10 sm:grid-cols-3">
          {infoItems.map((item, i) => {
            const Icon = item.icon;
            const content = (
              <div className="group flex h-full items-center gap-4 border hairline bg-surface p-5 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover">
                <span className="grid h-10 w-10 shrink-0 place-items-center border hairline bg-tint/[0.02] text-acid transition-colors duration-300 group-hover:border-acid/40 group-hover:bg-acid/[0.08]">
                  <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                    {item.label}
                  </div>
                  <div className="mt-1 truncate text-sm font-medium text-fg-strong transition-colors group-hover:text-acid">
                    {item.value}
                  </div>
                </div>
              </div>
            );

            return (
              <Reveal key={item.label} delay={i * 0.05}>
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block h-full"
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm
              key={initialType}
              initialType={initialType}
              copy={contact.form}
              projectTypeLabels={services.projectTypes}
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <QuickResponseCard copy={contact.card} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
