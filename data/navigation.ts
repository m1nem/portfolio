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
  { key: "web", href: "/contact?type=Business%20Website" },
  { key: "automation", href: "/contact?type=Automation%20%2F%20AI%20Chatbot" },
  { key: "apps", href: "/contact?type=Custom%20Web%20App" },
];
