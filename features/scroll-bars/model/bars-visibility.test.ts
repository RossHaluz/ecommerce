import { describe, expect, it } from "vitest";
import { INITIAL_BARS_STATE, nextBarsState, type BarsState } from "./bars-visibility";

const scrollThrough = (positions: number[], start: BarsState = INITIAL_BARS_STATE) =>
  positions.reduce(nextBarsState, start);

describe("nextBarsState", () => {
  it("hides the bars when scrolling down past the top", () => {
    expect(scrollThrough([100, 300]).hidden).toBe(true);
  });

  it("shows them again on the way up", () => {
    expect(scrollThrough([100, 600, 500]).hidden).toBe(false);
  });

  it("always shows them near the top of the page", () => {
    expect(scrollThrough([100, 600, 60]).hidden).toBe(false);
    expect(scrollThrough([600, -20]).hidden).toBe(false);
  });

  it("ignores a jitter smaller than the step, even when it adds up slowly", () => {
    const hidden = scrollThrough([100, 600]);
    expect(nextBarsState(hidden, 595)).toBe(hidden);
    expect(scrollThrough([597, 594, 591], hidden).hidden).toBe(false);
  });
});
