import { cache } from "react";
import { headers } from "next/headers";
import { resolveLocale, type Locale } from "@/lib/i18n";

export const getLocale = cache(async (): Promise<Locale> => {
  const h = await headers();
  return resolveLocale(h.get("accept-language"));
});
