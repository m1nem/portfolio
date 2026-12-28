import type { ReactNode } from "react";
import { SITE_HOST } from "@/lib/config";
import { pluralize, type Dictionary, type Locale } from "@/lib/i18n";
import { FALLBACK_AURORA_VERSION } from "@/lib/releases";
import { cn } from "@/lib/utils";
import type { MockKind } from "@/types";

interface MockupProps {
  kind: MockKind;
  labels: Dictionary["mockups"];
  locale?: Locale;
  auroraVersion?: string;
}

function ChromeFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden border hairline"
      style={{
        background:
          "radial-gradient(120% 90% at 8% 0%, var(--mockup-grad-a) 0%, var(--mockup-grad-base) 58%), linear-gradient(145deg, var(--mockup-grad-b) 0%, var(--mockup-grad-c) 100%)",
      }}
    >
      <div className="tech-grid-sm pointer-events-none absolute inset-0 opacity-45" />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between border-b hairline bg-surface-muted/80 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-danger/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-acid/70" />
          </div>
          <span className="truncate pl-3 font-mono text-[9px] tracking-[0.08em] text-fg-muted">
            {title}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col p-3.5">{children}</div>
      </div>
    </div>
  );
}

function Bars({
  heights,
  highlightLast = true,
  className,
}: {
  heights: readonly number[];
  highlightLast?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end gap-1", className)}>
      {heights.map((h, i) => (
        <span
          key={i}
          className={cn(
            "flex-1 transition-all duration-300",
            highlightLast && i === heights.length - 1 ? "bg-acid" : "bg-line/15 group-hover:bg-line/25",
          )}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function MiniCard({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="border hairline bg-surface-panel/85 px-2.5 py-2">
      <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-fg-subtle">
        {label}
      </div>
      <div className={cn("mt-1 font-display text-sm font-semibold", accent ? "text-acid" : "text-fg")}>
        {value}
      </div>
    </div>
  );
}

export function Mockup({
  kind,
  labels,
  locale = "en",
  auroraVersion = FALLBACK_AURORA_VERSION,
}: MockupProps) {
  switch (kind) {
    case "music":
      return (
        <ChromeFrame title={`${labels.chromeMusic} · v${auroraVersion}`}>
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="h-12 w-12 shrink-0 border border-acid/30"
                style={{
                  background:
                    "linear-gradient(135deg, var(--acid-fill) 0%, var(--mockup-grad-a) 85%)",
                }}
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="h-2.5 w-2/3 bg-fg/80" />
                <div className="h-1.5 w-1/2 bg-line/20" />
              </div>
              <span className="shrink-0 border border-acid/30 bg-acid/[0.08] px-1.5 py-0.5 font-mono text-[8px] text-acid">
                v{auroraVersion}
              </span>
            </div>
            <div className="space-y-2 border hairline bg-surface-panel/80 p-2.5">
              <Bars heights={[30, 58, 82, 46, 94, 62, 40, 74, 52, 86, 48, 36]} className="h-8" />
              <div className="h-1 w-full bg-line/10">
                <div className="h-full w-3/5 bg-acid" />
              </div>
            </div>
          </div>
        </ChromeFrame>
      );

    case "turbo":
      return (
        <ChromeFrame title={labels.chromeTurbo}>
          <div className="flex items-center justify-between border hairline bg-surface-panel/85 px-2.5 py-1.5 font-mono text-[9px]">
            <span className="flex items-center gap-1.5 text-acid">
              <span className="h-1.5 w-1.5 rounded-full bg-acid" />
              {labels.turboActive}
            </span>
            <span className="text-fg-subtle">BTN_SIDE</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            <MiniCard label={labels.turboTrigger} value="SIDE" />
            <MiniCard label={labels.turboRate} value="15 CPS" accent />
            <MiniCard label={labels.turboDelay} value="0 ms" />
          </div>
          <div className="mt-2.5 flex flex-1 flex-col justify-end border hairline bg-surface-panel/75 p-2.5">
            <div className="flex items-center gap-1">
              {[1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0].map((on, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-3.5 flex-1 transition-all duration-300",
                    on ? "bg-acid" : "bg-line/10",
                  )}
                />
              ))}
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-fg-subtle">
              <span>duty 0.30</span>
              <span className="text-fg-muted">--headless</span>
            </div>
          </div>
        </ChromeFrame>
      );

    case "ytplay":
      return (
        <ChromeFrame title={labels.chromeYtplay}>
          <div className="flex flex-1 flex-col justify-between border hairline bg-surface-panel/90 p-3 font-mono text-[9px] leading-relaxed">
            <div className="space-y-1">
              <div className="text-fg">
                <span className="mr-1.5 text-acid">$</span>
                ytplay -1 --1080 &quot;lofi mix&quot;
              </div>
              <div className="text-fg-subtle">{labels.ytplaySearching}</div>
              <div style={{ color: "var(--mockup-log-cyan)" }}>{labels.ytplayStreaming}</div>
            </div>
            <div className="space-y-1.5 border-t hairline pt-2">
              <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.1em] text-fg-muted">
                <span>yt-dlp · mpv</span>
                <span className="text-acid">1080p</span>
              </div>
              <div className="h-1.5 w-full bg-line/10">
                <div className="h-full w-2/3 bg-acid" />
              </div>
            </div>
          </div>
        </ChromeFrame>
      );

    case "cli": {
      const count = 211;
      return (
        <ChromeFrame title={labels.chromeCli}>
          <div className="flex flex-1 flex-col justify-between border hairline bg-surface-panel/90 p-3 font-mono text-[9.5px]">
            <div className="space-y-1.5">
              <div className="text-fg">
                <span className="mr-1.5 text-acid">$</span>
                sift ~/Downloads --by type
              </div>
              <div className="text-fg-body">{labels.compressing}</div>
              <div className="text-acid">
                ✓ {count} {pluralize(count, locale, labels.files)}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5 pt-2 text-[8px] uppercase tracking-[0.1em] text-fg-muted">
              <span className="border hairline px-1.5 py-0.5 text-center">img</span>
              <span className="border hairline px-1.5 py-0.5 text-center">pdf</span>
              <span className="border hairline px-1.5 py-0.5 text-center">zip</span>
            </div>
          </div>
        </ChromeFrame>
      );
    }

    case "ecommerce": {
      const prices = ["$49", "$29", "$64", "$39"];
      return (
        <ChromeFrame title={labels.chromeEcommerce}>
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex items-center justify-between gap-2 border hairline bg-surface-panel/85 px-2.5 py-1.5">
              <span className="font-display text-[9px] font-semibold uppercase tracking-[0.14em] text-fg">
                MODERN<span className="text-acid">.</span>
              </span>
              <div className="flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.08em]">
                <span className="border hairline px-1.5 py-0.5 text-fg-subtle">
                  {labels.storeTheme}
                </span>
                <span className="border hairline px-1.5 py-0.5 text-fg-subtle">
                  {labels.storeLang}
                </span>
                <span className="border border-acid/40 bg-acid/[0.08] px-1.5 py-0.5 text-acid">
                  {labels.storeCart}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em]">
              <span className="text-fg-muted">{labels.storeProducts}</span>
              <span className="text-acid">{labels.storeSale}</span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-4 gap-1.5">
              {prices.map((price, i) => (
                <div
                  key={price}
                  className="flex min-h-0 flex-col border hairline bg-surface-panel/75 p-1.5"
                >
                  <div
                    className="min-h-0 flex-1 border border-acid/20"
                    style={{
                      background:
                        i % 2 === 0
                          ? "linear-gradient(135deg, var(--mockup-grad-a), var(--mockup-grad-c))"
                          : "linear-gradient(135deg, var(--mockup-grad-b), var(--mockup-grad-a))",
                    }}
                  />
                  <div className="mt-1.5 h-1.5 w-4/5 bg-fg/60" />
                  <div className="mt-1 flex items-center justify-between gap-1">
                    <span className="h-1 w-1/3 bg-line/20" />
                    <span className="font-mono text-[7px] font-semibold text-acid">{price}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t hairline pt-1.5 font-mono text-[7px] uppercase tracking-[0.1em] text-fg-subtle">
              <span>Rust · SQLite · PBKDF2</span>
              <span className="text-fg-muted">{labels.storeAdmin}</span>
            </div>
          </div>
        </ChromeFrame>
      );
    }

    case "portfolio":
      return (
        <ChromeFrame title={SITE_HOST}>
          <div className="flex flex-1 flex-col justify-between border hairline bg-surface-panel/80 p-3">
            <div className="flex items-center justify-between">
              <span className="h-3 w-3 bg-acid-fill" />
              <div className="flex gap-1.5">
                <span className="h-1.5 w-6 bg-line/20" />
                <span className="h-1.5 w-6 bg-line/20" />
                <span className="h-1.5 w-6 bg-acid/60" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-3 w-2/3 bg-fg/85" />
              <div className="h-3 w-1/2 bg-acid" />
              <div className="h-1.5 w-4/5 bg-line/15" />
            </div>
            <div className="flex gap-2">
              <span className="h-5 w-16 bg-acid-fill" />
              <span className="h-5 w-16 border hairline" />
            </div>
          </div>
        </ChromeFrame>
      );

    case "discord": {
      const entries = [
        { tag: "BAN", color: "var(--danger-fg)", text: labels.modBan },
        { tag: "WARN", color: "var(--acid)", text: labels.modWarn },
        { tag: "PURGE", color: "var(--mockup-log-cyan)", text: labels.modPurge },
      ];
      return (
        <ChromeFrame title={labels.chromeDiscord}>
          <div className="flex flex-1 flex-col gap-2 font-mono text-[8px]">
            <div className="flex items-center justify-between border hairline bg-surface-panel/85 px-2.5 py-1.5">
              <span className="flex items-center gap-1.5 text-acid">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                {labels.autoModActive}
              </span>
              <span className="text-fg-subtle">#{labels.log}</span>
            </div>
            <div className="flex min-h-0 flex-1 flex-col justify-between border-l-2 border-acid/70 bg-surface-panel/75 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-[10px] font-semibold text-fg">
                  {labels.modBotName}
                </span>
                <span className="border border-acid/30 bg-acid/[0.08] px-1.5 py-0.5 text-[7px] uppercase text-acid">
                  {labels.modEmbedTag}
                </span>
              </div>
              <div className="space-y-1.5">
                {entries.map((entry) => (
                  <div key={entry.tag} className="flex items-center gap-2">
                    <span
                      className="w-10 shrink-0 font-semibold text-[7px] uppercase"
                      style={{ color: entry.color }}
                    >
                      [{entry.tag}]
                    </span>
                    <span className="truncate text-fg-body">{entry.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t hairline pt-1.5 text-[7px] uppercase tracking-[0.1em] text-fg-subtle">
                <span className="truncate">{labels.modStorage}</span>
                <span className="shrink-0 text-acid">{labels.modCase}</span>
              </div>
            </div>
          </div>
        </ChromeFrame>
      );
    }

    case "scraper":
      return (
        <ChromeFrame title={labels.chromeScraper}>
          <div className="flex flex-1 flex-col justify-between border hairline bg-surface-panel/90 p-3 font-mono text-[9.5px] leading-relaxed">
            <div className="space-y-1">
              <div className="text-acid">{labels.proxiesLoaded}</div>
              <div className="text-fg-body">{labels.recordsParsed}</div>
              <div style={{ color: "var(--mockup-log-cyan)" }}>{labels.payloadDelivered}</div>
            </div>
            <div className="flex items-center justify-between border-t hairline pt-2 text-[9px] text-fg-subtle">
              <span>{labels.running}</span>
              <span className="h-1.5 w-16 overflow-hidden bg-line/10">
                <span className="block h-full w-3/4 bg-acid" />
              </span>
            </div>
          </div>
        </ChromeFrame>
      );

    case "kanban": {
      const cols = [
        {
          label: labels.kanbanTodo,
          accent: false,
          cards: [
            { priority: labels.priorityHigh, avatar: "A", color: "var(--acid)" },
            { priority: labels.priorityMed, avatar: "M", color: "var(--mockup-log-cyan)" },
          ],
        },
        {
          label: labels.kanbanDoing,
          accent: true,
          cards: [{ priority: labels.priorityHigh, avatar: "D", color: "var(--mockup-log-violet)" }],
        },
        {
          label: labels.kanbanDone,
          accent: false,
          cards: [
            { priority: labels.priorityLow, avatar: "S", color: "var(--acid)" },
            { priority: labels.priorityMed, avatar: "A", color: "var(--mockup-log-cyan)" },
          ],
        },
      ];
      return (
        <ChromeFrame title={labels.chromeKanban}>
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex items-center justify-between gap-2 font-mono text-[7px] uppercase tracking-[0.1em]">
              <span className="flex items-center gap-1.5 text-acid">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                {labels.kanbanLive}
              </span>
              <span className="truncate text-fg-subtle">{labels.kanbanCollaborators}</span>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-3 gap-1.5">
              {cols.map((col) => (
                <div
                  key={col.label}
                  className="flex min-h-0 flex-col border hairline bg-surface-panel/75 p-1.5"
                >
                  <div className="flex items-center justify-between gap-1 font-mono text-[7px] uppercase tracking-[0.1em]">
                    <span className={col.accent ? "text-acid" : "text-fg-subtle"}>
                      {col.label}
                    </span>
                    <span className="text-fg-subtle">{col.cards.length}</span>
                  </div>
                  <div className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5">
                    {col.cards.map((card, idx) => (
                      <div
                        key={`${card.avatar}-${idx}`}
                        className={cn(
                          "border p-1.5",
                          col.accent && idx === 0
                            ? "border-acid/40 bg-acid/[0.08]"
                            : "hairline bg-tint/[0.03]",
                        )}
                      >
                        <div className="flex items-start justify-between gap-1">
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="h-1 w-4/5 bg-line/25" />
                            <div className="h-1 w-1/2 bg-line/15" />
                          </div>
                          <span
                            className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full font-mono text-[6px] font-semibold text-acid-ink"
                            style={{ background: card.color }}
                          >
                            {card.avatar}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span
                            className={cn(
                              "border px-1 py-px font-mono text-[6px] uppercase leading-none",
                              col.accent && idx === 0
                                ? "border-acid/40 text-acid"
                                : "border-line/10 text-fg-subtle",
                            )}
                          >
                            {card.priority}
                          </span>
                          <span className="font-mono text-[7px] leading-none text-fg-subtle">
                            ⋮⋮
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ChromeFrame>
      );
    }
  }
}
