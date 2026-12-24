import { describe, expect, it, vi } from "vitest";

const trackDeferredEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({ trackDeferredEvent: (...args: unknown[]) => trackDeferredEvent(...args) }));

import { trackSearch } from "./track-search";

describe("trackSearch", () => {
  it("sends GA4's standard search event with the query, how many parts it found and the model scope", () => {
    trackSearch("фара q7", 12, false);
    expect(trackDeferredEvent).toHaveBeenCalledWith("search", { search_term: "фара q7", results: 12, within_model: false });
  });

  it("reports a search that found nothing too, so the share of empty searches is visible", () => {
    trackSearch("сідушки", 0, true);
    expect(trackDeferredEvent).toHaveBeenCalledWith("search", { search_term: "сідушки", results: 0, within_model: true });
  });

  it("marks a search that found parts only without one of its words", () => {
    trackSearch("двері a4 шумоізолчція", 40, false, true);
    expect(trackDeferredEvent).toHaveBeenCalledWith("search", { search_term: "двері a4 шумоізолчція", results: 40, within_model: false, relaxed: true });
  });
});
