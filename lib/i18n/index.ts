import { en, type Dictionary } from "@/lib/i18n/en";
import { pl } from "@/lib/i18n/pl";

export type Locale = "en" | "pl";
export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { en, pl };

export function resolveLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "en";
  let bestLocale: Locale = "en";
  let bestQ = -1;

  for (const part of acceptLanguage.split(",")) {
    const [rawTag, ...params] = part.trim().split(";");
    const lang = rawTag?.trim().toLowerCase().split("-")[0];
    if (lang !== "en" && lang !== "pl") continue;

    let q = 1;
    for (const param of params) {
      const [k, v] = param.trim().split("=");
      if (k?.toLowerCase() === "q" && v !== undefined) {
        const parsed = Number.parseFloat(v);
        q = Number.isFinite(parsed) ? parsed : 0;
      }
    }

    if (q > 0 && q > bestQ) {
      bestQ = q;
      bestLocale = lang;
    }
  }

  return bestLocale;
}

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

export function pluralize(
  count: number,
  locale: Locale,
  forms: { one: string; few: string; many: string },
): string {
  if (locale === "pl") {
    if (count === 1) return forms.one;
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms.few;
    return forms.many;
  }
  return count === 1 ? forms.one : forms.many;
}
