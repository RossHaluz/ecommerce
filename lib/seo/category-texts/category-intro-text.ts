import { CATEGORY_INTRO_TEXTS_RU } from "./category-intro-texts.ru";

/** «About the section» text for a category page: the database text in Ukrainian, its hand-made copy in Russian, none elsewhere (pl is noindex). */
export function categoryIntroText(locale: string, categorySlug: string, databaseText: string | null | undefined): string | undefined {
  if (locale === "uk") return databaseText || undefined;
  if (locale === "ru") return CATEGORY_INTRO_TEXTS_RU[categorySlug];
  return undefined;
}
