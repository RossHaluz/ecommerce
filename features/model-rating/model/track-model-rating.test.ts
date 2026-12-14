import { describe, expect, it, vi } from "vitest";

const trackEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({ trackEvent: (...args: unknown[]) => trackEvent(...args) }));

import { trackModelRating } from "./track-model-rating";

describe("trackModelRating", () => {
  it("sends the stars and the model they were given for", () => {
    trackModelRating(4, "Q7 4M (2015–2019)");
    expect(trackEvent).toHaveBeenCalledWith("model_pick_rating", { rating: 4, model: "Q7 4M (2015–2019)" });
  });
});
