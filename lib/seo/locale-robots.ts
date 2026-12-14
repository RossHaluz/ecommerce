import type { Metadata } from "next";
import { INDEXED_LOCALES, isIndexedLocale, type Locale } from "@/i18n/locales";

/** Robots for a page in a language: a language kept out of Google gets noindex, links still followed. */
export const localeRobots = (locale: Locale, indexed: readonly Locale[] = INDEXED_LOCALES): Pick<Metadata, "robots"> =>
  isIndexedLocale(locale, indexed) ? {} : { robots: { index: false, follow: true } };
