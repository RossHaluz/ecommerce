export const MERCHANT_CENTER_ID = 5916228756;

// Merchant Center promises 1–4 days by Nova Poshta, and the manager calls first; Google asks for the review after this date.
const DELIVERY_DAYS = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface SurveyOptIn {
  merchant_id: number;
  order_id: string;
  email: string;
  delivery_country: "UA";
  estimated_delivery_date: string;
}

/** What Google Customer Reviews needs to offer the buyer a survey; null without an email — Google has nowhere to send it. */
export function surveyOptIn(order: { orderNumber: number; email?: string | null }, now: Date): SurveyOptIn | null {
  const email = order.email?.trim();
  if (!email) return null;

  return {
    merchant_id: MERCHANT_CENTER_ID,
    order_id: String(order.orderNumber),
    email,
    delivery_country: "UA",
    estimated_delivery_date: new Date(now.getTime() + DELIVERY_DAYS * DAY_MS).toISOString().slice(0, 10),
  };
}
