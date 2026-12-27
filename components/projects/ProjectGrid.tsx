"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mockup } from "@/components/mockups/Mockup";
import { TechBadge } from "@/components/ui/TechBadge";
import { pluralize, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory, ProjectStatus } from "@/types";

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Built: "border-acid/30 bg-acid/[0.08] text-acid",
  Prototype: "border-cyan-accent/30 bg-cyan-accent/[0.08] text-cyan-accent",
  "In Development": "border-line/15 bg-tint/[0.04] text-fg-strong",
  "Coming Soon": "border-line/10 bg-tint/[0.02] text-fg-muted",
};

interface ProjectGridProps {
  projects: Project[];
  categories: readonly ("All" | ProjectCategory)[];
  copy: Pick<
    Dictionary["projects"],
    "filterAria" | "results" | "categories" | "statuses" | "featuredLabel" | "sourceCode"
  >;
  mockups: Dictionary["mockups"];
  locale: Locale;
  auroraVersion: string;
  gridId: string;
}

export function ProjectGrid({
  projects,
  categories,
  copy,
  mockups,
  locale,
  auroraVersion,
  gridId,
}: ProjectGridProps) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const reduce = useReducedMotion() ?? false;

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y hairline py-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={copy.filterAria} className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const selected = active === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(cat)}
                className={cn(
                  "relative px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200",
                  selected ? "text-acid" : "text-fg-muted hover:text-fg",
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`project-filter-${gridId}`}
                    transition={
                      reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 border border-acid/45 bg-acid/[0.1]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{copy.categories[cat]}</span>
              </button>
            );
          })}
        </div>

        <span
          aria-live="polite"
          className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-subtle"
        >
          {filtered.length} {pluralize(filtered.length, locale, copy.results)}
        </span>
      </div>

      <motion.div
        layout={!reduce}
        className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.mock}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              transition={
                reduce ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
              }
              className={cn(
                "group flex h-full flex-col border bg-surface p-5 shadow-card transition-colors duration-300 hover:border-acid/30 hover:bg-surface-hover",
                project.featured ? "border-acid/30" : "hairline",
              )}
            >
              <Mockup
                kind={project.mock}
                labels={mockups}
                locale={locale}
                auroraVersion={auroraVersion}
              />

              <div className="mt-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
                    {copy.categories[project.category]}
                  </span>
                  {project.featured && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-acid">
                      · {copy.featuredLabel}
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    "inline-flex border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em]",
                    STATUS_STYLES[project.status],
                  )}
                >
                  {copy.statuses[project.status]}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-fg">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-body">{project.desc}</p>

              <div className="mt-5 border-t hairline pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <TechBadge key={tech}>{tech}</TechBadge>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline group/repo mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-acid"
                  >
                    <span>{copy.sourceCode}</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5"
                    />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
