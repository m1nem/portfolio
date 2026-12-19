import { Code2, RefreshCw, Rocket, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { IncludedItem, ServiceItem } from "@/types";

export const PROJECT_TYPES = [
  "Website",
  "Complex Website / API",
  "Discord Bot",
  "Data Scraper",
  "PC Parts",
  "Other",
] as const;

export function getServices(items: Dictionary["services"]["items"]): ServiceItem[] {
  return [
    { price: "$75", preset: "Website", ...items.landing },
    { price: "$180", preset: "Website", ...items.multipage },
    { price: "$350+", preset: "Complex Website / API", featured: true, ...items.fullstack },
    { price: "$60", preset: "Discord Bot", ...items.discord },
    { price: "$80", preset: "Data Scraper", ...items.scraper },
    { price: "$25", preset: "PC Parts", ...items.pc },
  ];
}

export function getIncludedItems(
  items: Dictionary["services"]["included"]["items"],
): IncludedItem[] {
  return [
    { icon: RefreshCw, ...items.revisions },
    { icon: Code2, ...items.source },
    { icon: Rocket, ...items.deploy },
    { icon: ShieldCheck, ...items.fixes },
  ];
}
