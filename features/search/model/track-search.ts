import { trackDeferredEvent } from "@/lib/analytics/gtag";

/** GA4 reads site search only from ?q=/?search=…; ours is ?searchValue=, so the «search» event is sent by hand. */
export const trackSearch = (query: string, results: number, withinModel: boolean) =>
  trackDeferredEvent("search", { search_term: query, results, within_model: withinModel });
