import { MODEL_TEXTS_UK } from "./model-texts.uk";
import { MODEL_TEXTS_RU } from "./model-texts.ru";

const MODEL_TEXTS: Record<string, Record<string, string>> = { uk: MODEL_TEXTS_UK, ru: MODEL_TEXTS_RU };

/** Hand-written text for a model page; only pages with search demand have one, in the languages Google indexes. */
export function modelSeoText(locale: string, modelSlug: string): string | undefined {
  return MODEL_TEXTS[locale]?.[modelSlug];
}
