import { describe, expect, it } from "vitest";
import { isStickyBarVisible } from "./sticky-bar-visibility";

describe("isStickyBarVisible", () => {
  it("shows the panel while the main CTA is still below the first screen", () => {
    expect(isStickyBarVisible({ isIntersecting: false })).toBe(true);
  });

  it("hides the panel while the main CTA itself is on screen", () => {
    expect(isStickyBarVisible({ isIntersecting: true })).toBe(false);
  });

  it("stays hidden until the CTA has been observed", () => {
    expect(isStickyBarVisible(undefined)).toBe(false);
  });
});
