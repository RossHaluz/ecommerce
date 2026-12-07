import { MODEL_TEXTS_UK } from "./model-texts.uk";

/** Hand-written text for a model page; only Ukrainian pages with search demand have one. */
export function modelSeoText(locale: string, modelSlug: string): string | undefined {
  return locale === "uk" ? MODEL_TEXTS_UK[modelSlug] : undefined;
}
