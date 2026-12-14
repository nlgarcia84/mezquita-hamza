import { ca } from "./ca";
import { es } from "./es";
import { ar } from "./ar";
import { defaultLocale } from "./config";
import type { Locale, Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = {
  ca,
  es,
  ar,
};

export const getDictionary = (locale: Locale): Dictionary => {
  return dictionaries[locale];
};

export const getLocale = (locale: string | undefined): Locale => {
  switch (locale) {
    case "ca":
    case "es":
    case "ar":
      return locale;
    default:
      return defaultLocale;
  }
};
