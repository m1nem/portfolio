import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeader";
import { getDictionary } from "@/lib/i18n";
import { getLocale } from "@/lib/i18n/server";

export default async function NotFound() {
  const { notFound } = getDictionary(await getLocale());

  return (
    <section className="relative overflow-hidden">
      <div
        className="tech-grid mask-radial pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[22rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background: "radial-gradient(ellipse at center, var(--hero-glow), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-5 py-24 sm:px-8">
        <Eyebrow>{notFound.eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.25rem,5.4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-fg">
          {notFound.title}
        </h1>
        <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-fg-body sm:text-base">
          {notFound.desc}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button
            href="/"
            size="lg"
            icon={ArrowLeft}
            iconClassName="order-first group-hover:-translate-x-0.5"
          >
            {notFound.homeButton}
          </Button>
          <Button href="/contact" variant="secondary" size="lg" icon={ArrowUpRight}>
            {notFound.contactButton}
          </Button>
        </div>
      </div>
    </section>
  );
}
