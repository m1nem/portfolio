import type { Dictionary } from "@/lib/i18n";

export type NavKey = keyof Dictionary["nav"]["items"];

export const NAV_LINKS: readonly { key: NavKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "skills", href: "/skills" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
];

export function getNavLinks(nav: Pick<Dictionary["nav"], "items">) {
  return NAV_LINKS.map((item) => ({
    href: item.href,
    label: nav.items[item.key],
  }));
}

export type FooterServiceKey = keyof Dictionary["footer"]["services"];

export const FOOTER_SERVICE_LINKS: readonly { key: FooterServiceKey; href: string }[] = [
  { key: "web", href: "/contact?type=Website" },
  { key: "discord", href: "/contact?type=Discord%20Bot" },
  { key: "scraping", href: "/contact?type=Data%20Scraper" },
  { key: "pc", href: "/contact?type=PC%20Parts" },
];
