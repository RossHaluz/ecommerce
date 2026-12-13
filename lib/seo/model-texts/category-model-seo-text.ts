import { CATEGORY_MODEL_TEXTS_UK } from "./category-model-texts.uk";

/** Hand-written text for a «part × model line or generation» page; only Ukrainian pairs with search demand or a large range have one. */
export function categoryModelSeoText(locale: string, categorySlug: string, modelSlug: string): string | undefined {
  return locale === "uk" ? CATEGORY_MODEL_TEXTS_UK[`${categorySlug}/${modelSlug}`] : undefined;
}
