import { trackEvent } from "@/lib/analytics/gtag";

/** Opening the form, not just sending it: the gap between the two is the visitors the form loses. */
export const trackAskPriceOpen = (productId: string) => trackEvent("ask_price_open", { item_id: productId });
