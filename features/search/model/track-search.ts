import { trackDeferredEvent } from "@/lib/analytics/gtag";

/**
 * GA4 reads site search only from ?q=/?search=…; ours is ?searchValue=, so the «search» event is sent by hand.
 * `relaxed`: found only after dropping a word — counted apart, or such searches would hide among the successful ones.
 */
export const trackSearch = (query: string, results: number, withinModel: boolean, relaxed = false) =>
  trackDeferredEvent("search", { search_term: query, results, within_model: withinModel, ...(relaxed && { relaxed: true }) });
