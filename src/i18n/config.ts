import type { Locale, LocaleConfig } from "./types";

export const defaultLocale: Locale = "ca";

export const locales = ["ca", "es", "ar"] as const satisfies readonly Locale[];

export const localeConfig = {
  ca: { label: "Català", direction: "ltr", prefix: "", hreflang: "ca-ES", ogLocale: "ca_ES" },
  es: { label: "Español", direction: "ltr", prefix: "es", hreflang: "es-ES", ogLocale: "es_ES" },
  ar: { label: "العربية", direction: "rtl", prefix: "ar", hreflang: "ar-ES", ogLocale: "ar_ES" },
} satisfies Record<Locale, LocaleConfig>;

export const languages: Record<Locale, string> = Object.fromEntries(
  locales.map((locale) => [locale, localeConfig[locale].label]),
) as Record<Locale, string>;
