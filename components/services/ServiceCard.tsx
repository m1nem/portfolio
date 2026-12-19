import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn, pad2 } from "@/lib/utils";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  premiumLabel: string;
  requestLabel: string;
}

export function ServiceCard({ service, index, premiumLabel, requestLabel }: ServiceCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between border bg-surface p-6 shadow-card transition-colors duration-300 hover:bg-surface-hover sm:p-7",
        service.featured ? "border-acid/45" : "hairline hover:border-acid/30",
      )}
    >
      {service.featured && (
        <span className="absolute inset-x-0 top-0 h-[2px] bg-acid" aria-hidden="true" />
      )}

      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-fg-subtle">
            {pad2(index + 1)}
          </span>
          {service.featured && (
            <span className="inline-flex border border-acid/30 bg-acid/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-acid">
              {premiumLabel}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-fg">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-body">{service.desc}</p>

        <div className="mt-6 border-y hairline py-4 font-display text-3xl font-semibold tracking-tight text-fg">
          {service.price}
        </div>

        <ul className="mt-6 space-y-2.5">
          {service.includes.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-fg-strong">
              <Check size={14} strokeWidth={2.2} className="shrink-0 text-acid" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8">
        <Button
          href={`/contact?type=${encodeURIComponent(service.preset)}`}
          variant={service.featured ? "primary" : "secondary"}
          icon={ArrowUpRight}
          className="w-full"
        >
          {requestLabel}
        </Button>
      </div>
    </article>
  );
}
