import { describe, expect, it } from "vitest";
import {
  getBlogLocalizedPaths,
  getPublishedBlogPosts,
} from "./blog";
import { getBlogSlug, getLocalizedBlogPath } from "../i18n/routes";

const posts = [
  {
    id: "ca/halal-guide",
    data: {
      locale: "ca" as const,
      translationKey: "halal-guide",
      published: true,
      date: new Date("2026-12-13"),
    },
  },
  {
    id: "es/halal-guide",
    data: {
      locale: "es" as const,
      translationKey: "halal-guide",
      published: true,
      date: new Date("2026-12-13"),
    },
  },
  {
    id: "ar/halal-guide",
    data: {
      locale: "ar" as const,
      translationKey: "halal-guide",
      published: false,
      date: new Date("2026-12-13"),
    },
  },
  {
    id: "ca/prayer-five-times",
    data: {
      locale: "ca" as const,
      translationKey: "prayer-five-times",
      published: true,
      date: new Date("2026-12-15"),
    },
  },
];

describe("blog translations", () => {
  it("keeps nested content IDs as stable slugs", () => {
    expect(getBlogSlug("prayer-five-times", "ca")).toBe(
      "per-que-els-musulmans-resen-cinc-vegades",
    );
  });

  it("generates locale-specific blog paths", () => {
    expect(getLocalizedBlogPath("halal-guide", "ca")).toBe(
      "/blog/que-significa-halal-guia-senzilla",
    );
    expect(getLocalizedBlogPath("halal-guide", "es")).toBe(
      "/es/blog/que-significa-halal",
    );
    expect(getLocalizedBlogPath("halal-guide", "ar")).toBe(
      "/ar/blog/what-does-halal-mean",
    );
  });

  it("filters published articles by locale and orders them by date", () => {
    expect(getPublishedBlogPosts(posts, "ca").map((post) => post.id)).toEqual([
      "ca/prayer-five-times",
      "ca/halal-guide",
    ]);
    expect(getPublishedBlogPosts(posts, "ar")).toHaveLength(0);
  });

  it("only returns published translations for a translation key", () => {
    expect(getBlogLocalizedPaths(posts, "halal-guide")).toEqual({
      ca: "/blog/que-significa-halal-guia-senzilla",
      es: "/es/blog/que-significa-halal",
    });
  });
});
