import { trackDeferredEvent } from "@/lib/analytics/gtag";

/** A search that found nothing is demand the stock does not meet: the manager gets the weekly list from GA4. */
export const trackNoResults = (query: string, withinModel: boolean) =>
  trackDeferredEvent("search_no_results", { search_term: query, within_model: withinModel });
