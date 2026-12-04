import type { INPMetricWithAttribution } from "web-vitals/attribution";

// GA4 cuts event parameter values at 100 characters.
const MAX_PARAM_LENGTH = 100;

/** GA4 «inp» event: how slow the worst tap was, on which element, and whether JS or painting took the time. */
export function inpEventParams({ value, rating, attribution }: INPMetricWithAttribution) {
  return {
    value: Math.round(value),
    metric_rating: rating,
    inp_target: (attribution.interactionTarget || "(unknown)").slice(-MAX_PARAM_LENGTH),
    inp_type: attribution.interactionType,
    inp_input_delay: Math.round(attribution.inputDelay),
    inp_processing: Math.round(attribution.processingDuration),
    inp_presentation: Math.round(attribution.presentationDelay),
  };
}
