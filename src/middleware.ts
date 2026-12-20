import { middleware as i18nMiddleware } from "astro:i18n";
import { defineMiddleware } from "astro:middleware";

const applyI18n = i18nMiddleware({
  prefixDefaultLocale: false,
  redirectToDefaultLocale: false,
  fallbackType: "redirect",
});

export const onRequest = defineMiddleware((context, next) => {
  if (context.url.pathname === "/_actions" || context.url.pathname.startsWith("/_actions/")) {
    return next();
  }

  return applyI18n(context, next);
});
