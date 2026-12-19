"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getNavLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n";
import { cn, pad2 } from "@/lib/utils";
import { AvailabilityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { BrandMark } from "@/components/ui/BrandMark";
import { KofiIcon } from "@/components/ui/KofiIcon";

interface NavbarProps {
  nav: Dictionary["nav"];
  common: Dictionary["common"];
}

export function Navbar({ nav, common }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const links = getNavLinks(nav);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-acid-fill focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-acid-ink"
      >
        {common.skipToContent}
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          scrolled || open
            ? "hairline bg-surface-nav backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.name} — ${nav.homeAria}`}
            onClick={() => setOpenPath(null)}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <BrandMark className="transition-transform duration-300 group-hover:scale-105" />
          </Link>

          <nav aria-label={nav.mainAria} className="hidden items-center gap-1 lg:flex">
            {links.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200",
                    active ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3.5 -bottom-[1px] h-[1.5px] bg-acid"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle variant="segmented" labels={common.theme} />
            <a
              href={siteConfig.social.kofi}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={nav.supportAria}
              title={nav.supportAria}
              className="inline-flex h-[34px] w-[34px] items-center justify-center border border-line/12 bg-surface-muted text-fg-muted transition-colors duration-200 hover:border-acid/50 hover:bg-acid/[0.06] hover:text-acid"
            >
              <KofiIcon size={15} />
            </a>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 bg-acid-fill px-3.5 py-2 text-[12px] font-medium text-acid-ink shadow-[inset_0_0_0_1px_var(--acid-btn-ring)] transition-colors duration-200 hover:bg-acidsoft"
            >
              <span>{nav.hireMe}</span>
              <ArrowUpRight
                size={13}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle variant="cycle" labels={common.theme} />
            <button
              type="button"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.menuClose : nav.menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-line/12 bg-surface-muted text-fg transition-colors duration-200 hover:border-acid/50 hover:text-acid"
            >
              {open ? (
                <X size={17} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Menu size={17} strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={nav.dialogAria}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t hairline bg-surface-drawer backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-6xl flex-col justify-between gap-8 px-5 py-8 sm:px-8">
              <div>
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-fg-subtle">
                  {nav.drawerEyebrow}
                </div>
                <nav aria-label={nav.mobileAria} className="flex flex-col border-t hairline">
                  {links.map((item, i) => {
                    const active =
                      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpenPath(null)}
                        className={cn(
                          "group flex items-center justify-between border-b hairline py-4 transition-colors duration-200",
                          active ? "text-acid" : "text-fg hover:text-acid",
                        )}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[10px] text-fg-subtle">
                            {pad2(i + 1)}
                          </span>
                          <span className="font-display text-2xl font-semibold tracking-tight">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className={cn(
                            "transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                            active ? "text-acid" : "text-fg-subtle group-hover:text-acid",
                          )}
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4">
                <ThemeToggle variant="labeled" labels={common.theme} />
                <a
                  href={siteConfig.social.kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border hairline bg-surface-muted px-3.5 py-2.5 text-sm text-fg-body transition-colors duration-200 hover:border-acid/50 hover:text-acid"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <KofiIcon size={16} className="text-acid" />
                    <span>{nav.supportLabel}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="text-fg-subtle transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid"
                  />
                </a>
                <div className="flex items-center justify-between gap-3 border-t hairline pt-4">
                  <AvailabilityBadge label={common.availableCompact} compact />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                    {siteConfig.discordHandle}
                  </span>
                </div>
                <div onClick={() => setOpenPath(null)}>
                  <Button href="/contact" icon={ArrowUpRight} className="w-full">
                    {nav.startProject}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
