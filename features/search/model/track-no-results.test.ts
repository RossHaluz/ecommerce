import { describe, expect, it, vi } from "vitest";

const trackDeferredEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({ trackDeferredEvent: (...args: unknown[]) => trackDeferredEvent(...args) }));

import { trackNoResults } from "./track-no-results";

describe("trackNoResults", () => {
  it("reports the query that found nothing and whether it was limited to one model", () => {
    trackNoResults("сідушки", true);
    expect(trackDeferredEvent).toHaveBeenCalledWith("search_no_results", { search_term: "сідушки", within_model: true });
  });
});
