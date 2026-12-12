import { CATEGORY_MODEL_TEXTS_UK } from "./category-model-texts.uk";

/** Hand-written text for a «part × model line» page; only Ukrainian pairs with real search demand have one. */
export function categoryModelSeoText(locale: string, categorySlug: string, modelSlug: string): string | undefined {
  return locale === "uk" ? CATEGORY_MODEL_TEXTS_UK[`${categorySlug}/${modelSlug}`] : undefined;
}
