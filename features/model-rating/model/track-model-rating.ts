import { trackEvent } from "@/lib/analytics/gtag";
import type { Stars } from "./model-rating";

/** How easy finding their model was, 1–5, per model: a low average points at the picker to fix. */
export const trackModelRating = (stars: Stars, modelName: string) =>
  trackEvent("model_pick_rating", { rating: stars, model: modelName });
