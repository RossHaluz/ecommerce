import type { Metadata } from "next";
import { DEFAULT_LOCALE, INDEXED_LOCALES, LOCALE_HTML_LANG, isLocale, type Locale } from "@/i18n/locales";

/** Шлях сторінки в певній мові: українська на корені, решта з префіксом. */
export const localizedPath = (path: string, locale: Locale) => {
  const clean = path === "/" ? "" : path;
  if (locale === DEFAULT_LOCALE) return clean || "/";
  return `/${locale}${clean}`;
};

/**
 * canonical + hreflang для КОНКРЕТНОЇ сторінки. Задавати лише в сторінці, не в
 * layout: layout не знає шляху, і раніше всі сторінки отримували canonical
 * головної — Google вважав їх копіями головної.
 *
 * `path` — без мовного префікса і без query (?from=, ?page=…).
 */
export function buildAlternates(
  path: string,
  rawLocale: string,
  indexed: readonly Locale[] = INDEXED_LOCALES,
): NonNullable<Metadata["alternates"]> {
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  return {
    canonical: localizedPath(path, locale),
    languages: {
      // hreflang to a noindex version contradicts it, so only indexed languages are listed.
      ...Object.fromEntries(indexed.map((l) => [LOCALE_HTML_LANG[l], localizedPath(path, l)])),
      "x-default": localizedPath(path, DEFAULT_LOCALE),
    },
  };
}

/**
 * Для сторінки, чий текст є лише українською (товар: назва й опис з БД), /ru і /pl — її копії, тож canonical у
 * кожній мові веде на українську. Google радить для копій canonical, а не noindex: canonical передає українській
 * сторінці місце копії у видачі, noindex його просто викидає (у 12.2026 /pl-товари давали ~40% показів товарів).
 */
export const ukrainianOriginalAlternates = (path: string) => buildAlternates(path, DEFAULT_LOCALE, [DEFAULT_LOCALE]);
