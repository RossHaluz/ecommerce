import { describe, expect, it, vi } from "vitest";

const trackEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({ trackEvent: (...args: unknown[]) => trackEvent(...args) }));

import { trackAskPriceOpen } from "./track-ask-price-open";

describe("trackAskPriceOpen", () => {
  it("reports the opened form with the product id", () => {
    trackAskPriceOpen("9014");
    expect(trackEvent).toHaveBeenCalledWith("ask_price_open", { item_id: "9014" });
  });
});
