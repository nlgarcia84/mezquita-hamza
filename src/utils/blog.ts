import type { Locale } from "@/i18n/types";
import {
  getLocalizedBlogPath,
  type BlogTranslationKey,
} from "../i18n/routes";

export interface BlogPostLike {
  id: string;
  data: {
    locale: Locale;
    translationKey: string;
    published: boolean;
    date?: Date;
  };
}

export type BlogLocalizedPaths = Partial<Record<Locale, string>>;

export const getBlogSlug = (id: string): string => {
  const segments = id.split("/");
  return segments[segments.length - 1] || id;
};

export const getBlogPath = (
  locale: Locale,
  translationKey: string,
): string => getLocalizedBlogPath(translationKey as BlogTranslationKey, locale);

export const getPublishedBlogPosts = <T extends BlogPostLike>(
  posts: T[],
  locale: Locale,
): T[] =>
  posts
    .filter((post) => post.data.locale === locale && post.data.published)
    .sort((a, b) => {
      const firstDate = a.data.date?.getTime() ?? 0;
      const secondDate = b.data.date?.getTime() ?? 0;
      return secondDate - firstDate;
    });

export const getBlogLocalizedPaths = <T extends BlogPostLike>(
  posts: T[],
  translationKey: string,
): BlogLocalizedPaths => {
  const paths: BlogLocalizedPaths = {};

  posts
    .filter(
      (post) =>
        post.data.translationKey === translationKey && post.data.published,
    )
    .forEach((post) => {
      paths[post.data.locale] = getBlogPath(
        post.data.locale,
        post.data.translationKey as BlogTranslationKey,
      );
    });

  return paths;
};
