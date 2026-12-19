"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Heart, Mail } from "lucide-react";
import { FOOTER_SERVICE_LINKS, getNavLinks } from "@/data/navigation";
import { siteConfig } from "@/lib/config";
import { EMAIL_RE } from "@/lib/constants";
import type { Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/ui/BrandMark";
import { KofiIcon } from "@/components/ui/KofiIcon";

interface FooterProps {
  footer: Dictionary["footer"];
  common: Dictionary["common"];
  navItems: Dictionary["nav"]["items"];
}

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}

export function Footer({ footer, common, navItems }: FooterProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const navLinks = getNavLinks({ items: navItems });

  const socials = [
    { href: siteConfig.social.github, label: footer.socialLabels.github, icon: <GithubIcon />, external: true },
    { href: siteConfig.social.discord, label: footer.socialLabels.discord, icon: <DiscordIcon />, external: true },
    { href: siteConfig.social.x, label: footer.socialLabels.x, icon: <XIcon />, external: true },
    { href: siteConfig.social.kofi, label: footer.socialLabels.kofi, icon: <KofiIcon size={15} />, external: true },
    { href: `mailto:${siteConfig.email}`, label: footer.socialLabels.email, icon: <Mail size={15} aria-hidden="true" />, external: false },
  ];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_RE.test(trimmed)) {
      setError(footer.newsletter.invalidEmail);
      return;
    }
    setError("");
    setEmail("");
    setSubscribed(true);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t hairline bg-ink2">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-body">
              {footer.tagline}
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-9 w-9 items-center justify-center border border-line/10 bg-tint/[0.02] text-fg-body transition-colors duration-200 hover:border-acid/50 hover:bg-acid/[0.06] hover:text-acid"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
              {footer.quickLinksTitle}
            </h3>
            <nav aria-label={footer.quickLinksAria} className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-underline w-fit text-sm text-fg-body transition-colors hover:text-fg"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
              {footer.servicesTitle}
            </h3>
            <nav aria-label={footer.servicesAria} className="mt-4 flex flex-col gap-2.5">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="link-underline w-fit text-sm text-fg-body transition-colors hover:text-fg"
                >
                  {footer.services[item.key]}
                </Link>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
              {footer.newsletter.title}
            </h3>
            <p className="mt-4 text-sm text-fg-body">{footer.newsletter.desc}</p>
            <form onSubmit={onSubmit} noValidate className="mt-4">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={footer.newsletter.placeholder}
                  aria-label={footer.newsletter.label}
                  aria-invalid={Boolean(error)}
                  className={cn(
                    "min-w-0 flex-1 border border-r-0 bg-surface-input px-3.5 py-2.5 text-sm text-fg placeholder:text-fg-subtle focus:border-acid/60 focus:outline-none",
                    error ? "border-danger/50" : "border-line/12",
                  )}
                />
                <button
                  type="submit"
                  aria-label={footer.newsletter.submitAria}
                  className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-acid-fill text-acid-ink shadow-[inset_0_0_0_1px_var(--acid-btn-ring)] transition-colors hover:bg-acidsoft"
                >
                  {subscribed ? (
                    <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  )}
                </button>
              </div>
              {error && (
                <p role="alert" className="mt-2 font-mono text-[11px] text-danger-fg">
                  {error}
                </p>
              )}
              {subscribed && (
                <p role="status" className="mt-2 font-mono text-[11px] text-acid">
                  ● {footer.newsletter.subscribed}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t hairline pt-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-1.5">
            <span>© {year} {siteConfig.name}.</span>
            <span>{footer.rights}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <span>{footer.madeWith}</span>
              <Heart size={12} className="fill-acid text-acid" aria-hidden="true" />
              <span>{footer.by} {siteConfig.name}</span>
            </span>
            <a
              href={siteConfig.social.portfolioRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-fg-muted transition-colors hover:text-acid"
            >
              {footer.openSource}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
