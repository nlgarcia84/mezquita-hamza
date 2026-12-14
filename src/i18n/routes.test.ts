import { describe, expect, it } from "vitest";
import {
  getFallbackPath,
  getAvailableLocalizedPath,
  getBlogSlug,
  getLocalizedBlogPath,
  getLocalizedPath,
  getLocaleFromPath,
  getPermanentRedirect,
  normalizePath,
  permanentRedirects,
  removeLocalePrefix,
  resolveLocalizedPath,
} from "./routes";

describe("i18n routes", () => {
  it("normalizes root paths and trailing slashes", () => {
    expect(normalizePath("")).toBe("/");
    expect(normalizePath("/nosotros/")).toBe("/nosotros");
  });

  it("removes recognized and duplicated locale prefixes", () => {
    expect(removeLocalePrefix("/es/nosotros/")).toBe("/nosotros");
    expect(removeLocalePrefix("/es/ar/es/blog/")).toBe("/blog");
  });

  it("detects secondary locales and preserves the default locale", () => {
    expect(getLocaleFromPath("/ar/contacto")).toBe("ar");
    expect(getLocaleFromPath("/contacto")).toBe("ca");
  });

  it("generates localized root and nested paths", () => {
    expect(getLocalizedPath("/", "es")).toBe("/es/");
    expect(getLocalizedPath("/", "ar")).toBe("/ar/");
    expect(getLocalizedPath("/es/nosotros/", "ca")).toBe("/nosaltres");
    expect(getLocalizedPath("/es/blog?x=1#top", "ar")).toBe(
      "/ar/blog?x=1#top",
    );
    expect(getAvailableLocalizedPath("/?x=1", "es")).toBe("/es/?x=1");
    expect(getAvailableLocalizedPath("/blog", "es")).toBe("/es/blog");
    expect(getAvailableLocalizedPath("/blog", "ar")).toBe("/ar/blog");
    expect(getLocalizedPath("/nosaltres?ref=home#top", "ar")).toBe(
      "/ar/about?ref=home#top",
    );
  });

  it("resolves localized institutional and blog slugs", () => {
    expect(getLocalizedPath("/nosotros", "ca")).toBe("/nosaltres");
    expect(getLocalizedPath("/nosotros", "es")).toBe("/es/nosotros");
    expect(getLocalizedPath("/nosotros", "ar")).toBe("/ar/about");
    expect(getBlogSlug("prayer-five-times", "ca")).toBe(
      "per-que-els-musulmans-resen-cinc-vegades",
    );
    expect(getLocalizedBlogPath("prayer-five-times", "ar")).toBe(
      "/ar/blog/why-muslims-pray-five-times",
    );
  });

  it("falls back to the default locale when a translation is unavailable", () => {
    expect(getFallbackPath("/ar/nosotros")).toBe("/nosaltres");
    expect(resolveLocalizedPath("/nosotros", "ar", false)).toEqual({
      path: "/nosaltres",
      locale: "ca",
      isFallback: true,
    });
    expect(resolveLocalizedPath("/es/nosotros", "es", true)).toEqual({
      path: "/es/nosotros",
      locale: "es",
      isFallback: false,
    });
  });

  it("defines one-step permanent redirects for published legacy URLs", () => {
    expect(permanentRedirects["/nosotros"]).toEqual({
      destination: "/nosaltres",
      status: 301,
    });
    expect(permanentRedirects["/ar/horarios"]).toEqual({
      destination: "/ar/prayer-times",
      status: 301,
    });
    expect(permanentRedirects["/blog/que-significa-halal"]).toEqual({
      destination: "/blog/que-significa-halal-guia-senzilla",
      status: 301,
    });
    expect(getPermanentRedirect("/nosotros?ref=old#hero")).toEqual({
      destination: "/nosaltres?ref=old#hero",
      status: 301,
    });
    expect(
      Object.entries(permanentRedirects).every(
        ([source, redirect]) => source !== redirect.destination,
      ),
    ).toBe(true);
  });
});
