export const LOCALES = ["uk", "ru", "pl"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uk";

/** Українська живе на корені, решта — з префіксом. Так усі наявні URL і
 *  позиції в Google лишаються без жодного 301. */
export const LOCALE_PREFIX = "as-needed" as const;

export const LOCALE_LABELS: Record<Locale, string> = {
  uk: "Українська",
  ru: "Русский",
  pl: "Polski",
};

/** Для `lang` в <html> і для hreflang. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  uk: "uk-UA",
  ru: "ru-UA",
  pl: "pl-PL",
};

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

// The owner (08.12.2026): no sales to Poland, so /pl stays for visitors but out of Google — its 6k pages
// were taking the crawl budget the Ukrainian ones need.
// The owner (14.12.2026): /ru goes into Google — half of the results for «бампер ауди q7»-type queries are Russian.
export const INDEXED_LOCALES: readonly Locale[] = ["uk", "ru"];

// Product names and descriptions come from the database in Ukrainian only, so a /ru product page is a near-copy:
// 6k of them would spend the crawl budget the way /pl did.
export const PRODUCT_INDEXED_LOCALES: readonly Locale[] = ["uk"];

export const isIndexedLocale = (locale: Locale, indexed: readonly Locale[] = INDEXED_LOCALES) => indexed.includes(locale);
