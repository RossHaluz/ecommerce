import { trackDeferredEvent, trackEvent } from "@/lib/analytics/gtag";
import type { FitVerdict } from "@/entities/product/model/fit-verdict";

type FitState = FitVerdict["state"];

// Стан — у назві події, а не в параметрі: незареєстрований параметр GA4 у звітах не показує, а назву видно одразу.

export const trackFitShown = (state: FitState) => trackDeferredEvent(`fit_shown_${state}`, {});

export const trackFitClick = (target: "choose" | "change" | "vin" | "parts") => trackEvent(`fit_click_${target}`, {});

export const trackFitResult = (state: Exclude<FitState, "choose">) => trackEvent(`fit_result_${state}`, {});
