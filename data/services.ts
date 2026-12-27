import { Code2, RefreshCw, Rocket, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import type { IncludedItem, ServiceItem } from "@/types";

export const PROJECT_TYPES = [
  "Business Website",
  "Automation / AI Chatbot",
  "Custom Web App",
  "Interactive HTML5",
  "Other",
] as const;

export function getServices(items: Dictionary["services"]["items"]): ServiceItem[] {
  return [
    // TODO: confirm real starting prices/ranges with the owner before publishing.
    { price: "$75+", preset: "Business Website", ...items.websites },
    { price: "$80+", preset: "Automation / AI Chatbot", ...items.automations },
    {
      price: "$350+",
      preset: "Custom Web App",
      featured: true,
      ...items.webapps,
    },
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
