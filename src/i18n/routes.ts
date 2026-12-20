import { defaultLocale, localeConfig, locales } from "./config";
import type { Locale } from "./types";

export type SiteRouteKey =
  | "/"
  | "/nosotros"
  | "/horarios"
  | "/actividades"
  | "/contacto"
  | "/donaciones"
  | "/aviso-legal"
  | "/privacidad"
  | "/blog";

export type BlogTranslationKey = "halal-guide" | "prayer-five-times";

export interface LocalizedRouteResolution {
  path: string;
  locale: Locale;
  isFallback: boolean;
}

export const localizedSlugs: Record<SiteRouteKey, Record<Locale, string>> = {
  "/": { ca: "", es: "", ar: "" },
  "/nosotros": { ca: "nosaltres", es: "nosotros", ar: "about" },
  "/horarios": { ca: "horaris", es: "horarios", ar: "prayer-times" },
  "/actividades": { ca: "activitats", es: "actividades", ar: "activities" },
  "/contacto": { ca: "contacte", es: "contacto", ar: "contact" },
  "/donaciones": { ca: "donacions", es: "donaciones", ar: "donations" },
  "/aviso-legal": { ca: "avis-legal", es: "aviso-legal", ar: "legal-notice" },
  "/privacidad": { ca: "privacitat", es: "privacidad", ar: "privacy" },
  "/blog": { ca: "blog", es: "blog", ar: "blog" },
};

export const blogSlugs: Record<BlogTranslationKey, Record<Locale, string>> = {
  "halal-guide": {
    ca: "que-significa-halal-guia-senzilla",
    es: "que-significa-halal",
    ar: "what-does-halal-mean",
  },
  "prayer-five-times": {
    ca: "per-que-els-musulmans-resen-cinc-vegades",
    es: "por-que-los-musulmanes-rezan-cinco-veces",
    ar: "why-muslims-pray-five-times",
  },
};

const legacyRouteSlugs: Record<string, SiteRouteKey> = {
  "/nosotros": "/nosotros",
  "/nosaltres": "/nosotros",
  "/horarios": "/horarios",
  "/horaris": "/horarios",
  "/actividades": "/actividades",
  "/activitats": "/actividades",
  "/contacto": "/contacto",
  "/contacte": "/contacto",
  "/donaciones": "/donaciones",
  "/donacions": "/donaciones",
  "/aviso-legal": "/aviso-legal",
  "/avis-legal": "/aviso-legal",
  "/legal-notice": "/aviso-legal",
  "/privacidad": "/privacidad",
  "/privacitat": "/privacidad",
  "/privacy": "/privacidad",
  "/blog": "/blog",
};

const splitRouteSuffix = (route: string): { pathname: string; suffix: string } => {
  const suffixIndex = route.search(/[?#]/);
  if (suffixIndex === -1) return { pathname: route, suffix: "" };
  return { pathname: route.slice(0, suffixIndex), suffix: route.slice(suffixIndex) };
};

const prefixedLocales = locales.filter(
  (locale) => localeConfig[locale].prefix.length > 0,
);

const findLocalePrefix = (pathname: string): Locale | undefined =>
  prefixedLocales.find((locale) => {
    const prefix = `/${localeConfig[locale].prefix}`;
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  });

export const normalizePath = (route: string): string => {
  const { pathname, suffix } = splitRouteSuffix(route || "/");
  const withLeadingSlash = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const collapsedPath = withLeadingSlash.replace(/\/{2,}/g, "/");
  const normalizedPath = collapsedPath.replace(/\/+$/, "") || "/";
  return `${normalizedPath}${suffix}`;
};

export const removeLocalePrefix = (route: string): string => {
  const { pathname, suffix } = splitRouteSuffix(normalizePath(route));
  let normalizedPath = pathname;
  let locale = findLocalePrefix(normalizedPath);

  while (locale) {
    const prefix = `/${localeConfig[locale].prefix}`;
    normalizedPath = normalizedPath.slice(prefix.length) || "/";
    normalizedPath = normalizePath(normalizedPath);
    locale = findLocalePrefix(normalizedPath);
  }

  return `${normalizedPath}${suffix}`;
};

const getPathname = (route: string): string =>
  splitRouteSuffix(removeLocalePrefix(route)).pathname;

const findSiteRouteKey = (route: string): SiteRouteKey | undefined => {
  const pathname = getPathname(route);
  if (pathname === "/") return "/";

  const localizedMatch = Object.entries(localizedSlugs).find(
    ([routeKey, slugs]) =>
      routeKey !== "/" && Object.values(slugs).some((slug) => `/${slug}` === pathname),
  )?.[0] as SiteRouteKey | undefined;

  return localizedMatch ?? legacyRouteSlugs[pathname];
};

export const getSiteRouteKey = (route: string): SiteRouteKey | undefined =>
  findSiteRouteKey(route);

export const isBlogPath = (route: string): boolean => {
  const pathname = getPathname(route);
  return pathname === "/blog" || pathname.startsWith("/blog/");
};

export const getLocaleFromPath = (route: string): Locale => {
  const { pathname } = splitRouteSuffix(normalizePath(route));
  return findLocalePrefix(pathname) ?? defaultLocale;
};

export const getLocalizedPath = (route: string, locale: Locale): string => {
  const { suffix } = splitRouteSuffix(route);
  const routeKey = findSiteRouteKey(route);

  if (!routeKey) {
    const { pathname } = splitRouteSuffix(removeLocalePrefix(route));
    const prefix = localeConfig[locale].prefix;
    return `${prefix ? `/${prefix}` : ""}${pathname}${suffix}`;
  }

  const slug = localizedSlugs[routeKey][locale];
  const prefix = localeConfig[locale].prefix;
  const localizedPath = routeKey === "/"
    ? prefix ? `/${prefix}/` : "/"
    : `${prefix ? `/${prefix}` : ""}/${slug}`;

  return `${localizedPath}${suffix}`;
};

export const getBlogSlug = (
  translationKey: BlogTranslationKey,
  locale: Locale,
): string => blogSlugs[translationKey][locale];

export const getLocalizedBlogPath = (
  translationKey: BlogTranslationKey,
  locale: Locale,
  suffix = "",
): string => {
  const prefix = localeConfig[locale].prefix;
  return `${prefix ? `/${prefix}` : ""}/blog/${getBlogSlug(translationKey, locale)}${suffix}`;
};

export const isLocalizedRouteAvailable = (
  route: string,
  _locale: Locale,
): boolean => findSiteRouteKey(route) !== undefined;

export const getAvailableLocalizedPath = (
  route: string,
  locale: Locale,
): string | undefined =>
  isLocalizedRouteAvailable(route, locale)
    ? getLocalizedPath(route, locale)
    : undefined;

export const getFallbackPath = (route: string): string =>
  getLocalizedPath(route, defaultLocale);

export const resolveLocalizedPath = (
  route: string,
  locale: Locale,
  translationAvailable: boolean,
): LocalizedRouteResolution =>
  translationAvailable
    ? { path: getLocalizedPath(route, locale), locale, isFallback: false }
    : { path: getFallbackPath(route), locale: defaultLocale, isFallback: true };

export const permanentRedirects: Record<
  string,
  { destination: string; status: 301 }
> = {
  "/nosotros": { destination: "/nosaltres", status: 301 },
  "/horarios": { destination: "/horaris", status: 301 },
  "/actividades": { destination: "/activitats", status: 301 },
  "/contacto": { destination: "/contacte", status: 301 },
  "/donaciones": { destination: "/donacions", status: 301 },
  "/ar/nosotros": { destination: "/ar/about", status: 301 },
  "/ar/horarios": { destination: "/ar/prayer-times", status: 301 },
  "/ar/actividades": { destination: "/ar/activities", status: 301 },
  "/ar/contacto": { destination: "/ar/contact", status: 301 },
  "/ar/donaciones": { destination: "/ar/donations", status: 301 },
  "/blog/por-que-los-musulmanes-rezan-cinco-veces": {
    destination: "/blog/per-que-els-musulmans-resen-cinc-vegades",
    status: 301,
  },
  "/blog/que-significa-halal": {
    destination: "/blog/que-significa-halal-guia-senzilla",
    status: 301,
  },
  "/ar/blog/por-que-los-musulmanes-rezan-cinco-veces": {
    destination: "/ar/blog/why-muslims-pray-five-times",
    status: 301,
  },
  "/ar/blog/que-significa-halal": {
    destination: "/ar/blog/what-does-halal-mean",
    status: 301,
  },
};

export const getPermanentRedirect = (
  route: string,
): { destination: string; status: 301 } | undefined => {
  const { pathname, suffix } = splitRouteSuffix(normalizePath(route));
  const redirect = permanentRedirects[pathname];

  return redirect
    ? { ...redirect, destination: `${redirect.destination}${suffix}` }
    : undefined;
};
