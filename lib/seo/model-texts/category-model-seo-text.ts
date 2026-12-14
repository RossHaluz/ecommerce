import { CATEGORY_MODEL_TEXTS_UK } from "./category-model-texts.uk";
import { CATEGORY_MODEL_TEXTS_RU } from "./category-model-texts.ru";

const CATEGORY_MODEL_TEXTS: Record<string, Record<string, string>> = { uk: CATEGORY_MODEL_TEXTS_UK, ru: CATEGORY_MODEL_TEXTS_RU };

/** Hand-written text for a «part × model line or generation» page; only pairs with search demand or a large range have one. */
export function categoryModelSeoText(locale: string, categorySlug: string, modelSlug: string): string | undefined {
  return CATEGORY_MODEL_TEXTS[locale]?.[`${categorySlug}/${modelSlug}`];
}
