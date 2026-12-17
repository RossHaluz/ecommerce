import { beforeEach, describe, expect, it, vi } from "vitest";

const trackEvent = vi.fn();
const trackDeferredEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({
  trackEvent: (...args: unknown[]) => trackEvent(...args),
  trackDeferredEvent: (...args: unknown[]) => trackDeferredEvent(...args),
}));

import { trackFitClick, trackFitResult, trackFitShown } from "./track-fit";

describe("fit block analytics", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("holds the impression until the visitor's first action, like view_item", () => {
    trackFitShown("other");
    expect(trackDeferredEvent).toHaveBeenCalledWith("fit_shown_other", {});
    expect(trackEvent).not.toHaveBeenCalled();
  });

  it("names every click and outcome, so GA4 reports count them with no setup", () => {
    trackFitClick("choose");
    trackFitClick("parts");
    trackFitResult("fits");
    expect(trackEvent.mock.calls).toEqual([
      ["fit_click_choose", {}],
      ["fit_click_parts", {}],
      ["fit_result_fits", {}],
    ]);
  });
});
