import { ArrowUpRight } from "lucide-react";
import { StatusDot } from "@/components/ui/Badge";
import { siteConfig } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";

export function QuickResponseCard({ copy }: { copy: Dictionary["contact"]["card"] }) {
  const details = [
    { label: copy.timezoneLabel, value: copy.timezoneValue },
    { label: copy.availabilityLabel, value: copy.availabilityValue },
    { label: copy.replyLabel, value: copy.replyValue },
  ];

  return (
    <aside className="flex flex-col gap-5">
      {(siteConfig.owner.name || siteConfig.owner.photoUrl) && (
        <div className="flex items-center gap-4 border hairline bg-surface p-5 shadow-card">
          {siteConfig.owner.photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={siteConfig.owner.photoUrl}
              alt={siteConfig.owner.name || "Owner"}
              className="h-14 w-14 shrink-0 border hairline object-cover"
            />
          )}
          {siteConfig.owner.name && (
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
                {copy.ownerLabel}
              </div>
              <div className="mt-1 font-display text-base font-semibold text-fg">
                {siteConfig.owner.name}
              </div>
            </div>
          )}
        </div>
      )}
      <div className="border hairline bg-surface p-6 shadow-card sm:p-7">
        <div className="inline-flex items-center gap-2 border border-acid/25 bg-acid/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-acid">
          <StatusDot />
          <span>{copy.online}</span>
        </div>

        <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight text-fg">
          {copy.title}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-fg-body">{copy.desc}</p>

        <dl className="mt-6 space-y-3 border-t hairline pt-5">
          {details.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 text-sm">
              <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                {row.label}
              </dt>
              <dd className="text-right font-medium text-fg-strong">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href={siteConfig.social.discord}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between gap-4 border hairline bg-surface p-5 shadow-card transition-colors duration-300 hover:border-acid/35 hover:bg-surface-hover"
      >
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle">
            {copy.preferDiscord}
          </div>
          <div className="mt-1.5 flex items-center gap-2.5">
            <span className="font-display text-lg font-semibold tracking-tight text-fg group-hover:text-acid">
              {siteConfig.discordHandle}
            </span>
            <span className="border border-acid/25 bg-acid/[0.06] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-acid">
              {copy.fastest}
            </span>
          </div>
        </div>
        <ArrowUpRight
          size={18}
          strokeWidth={1.8}
          aria-hidden="true"
          className="shrink-0 text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid"
        />
      </a>
    </aside>
  );
}
