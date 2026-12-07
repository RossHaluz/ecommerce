import { GOOGLE_ADS_ID, trackEvent } from "./gtag";
import { purchaseEvent, type AnalyticsItem, type CheckoutType } from "./ecommerce-events";

// The Ads action «Покупка» counts only a `conversion` sent to its own label — the GA4 `purchase` never reached it.
export const PURCHASE_CONVERSION_SEND_TO = `${GOOGLE_ADS_ID}/bWsPCP_mxb4dEL6w-6FF`;

/** GA4 purchase + the Google Ads purchase conversion; transaction_id stops Ads counting one order twice. */
export function trackPurchase(orderNumber: number | string, items: AnalyticsItem[], checkoutType: CheckoutType) {
  const purchase = purchaseEvent(orderNumber, items, checkoutType);
  trackEvent("purchase", purchase);
  trackEvent("conversion", {
    send_to: PURCHASE_CONVERSION_SEND_TO,
    value: purchase.value,
    currency: purchase.currency,
    transaction_id: purchase.transaction_id,
  });
}
