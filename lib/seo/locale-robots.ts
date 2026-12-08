import type { Metadata } from "next";
import { isIndexedLocale, type Locale } from "@/i18n/locales";

/** Robots for every page of a language: a language kept out of Google gets noindex, links still followed. */
export const localeRobots = (locale: Locale): Pick<Metadata, "robots"> =>
  isIndexedLocale(locale) ? {} : { robots: { index: false, follow: true } };
