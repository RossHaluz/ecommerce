import { beforeEach, describe, expect, it, vi } from "vitest";

const trackEvent = vi.fn();
vi.mock("./gtag", () => ({
  GOOGLE_ADS_ID: "AW-18593273918",
  trackEvent: (...args: unknown[]) => trackEvent(...args),
}));

import { PURCHASE_CONVERSION_SEND_TO, trackPurchase } from "./track-purchase";

const bumper = { id: 7, title: "Бампер", price: 120, quantity: 2 } as any;

describe("trackPurchase", () => {
  beforeEach(() => trackEvent.mockReset());

  it("sends the GA4 purchase and the Google Ads purchase conversion for the same order", () => {
    trackPurchase(1042, [bumper], "checkout");

    expect(trackEvent).toHaveBeenCalledTimes(2);
    expect(trackEvent).toHaveBeenNthCalledWith(
      1,
      "purchase",
      expect.objectContaining({ transaction_id: "1042", checkout_type: "checkout" }),
    );
    const [, purchase] = trackEvent.mock.calls[0];
    expect(trackEvent).toHaveBeenNthCalledWith(2, "conversion", {
      send_to: PURCHASE_CONVERSION_SEND_TO,
      value: purchase.value,
      currency: purchase.currency,
      transaction_id: "1042",
    });
  });

  it("targets the «Покупка» label of the Audiparts Ads account", () => {
    expect(PURCHASE_CONVERSION_SEND_TO).toBe("AW-18593273918/bWsPCP_mxb4dEL6w-6FF");
  });
});
