import { describe, expect, it } from "vitest";
import { isStickyBarVisible } from "./sticky-bar-visibility";

describe("isStickyBarVisible", () => {
  it("shows the panel while the main CTA is still below the first screen", () => {
    expect(isStickyBarVisible({ intersectionRatio: 0 })).toBe(true);
  });

  it("shows the panel while only the CTA's top edge peeks above the fold", () => {
    expect(isStickyBarVisible({ intersectionRatio: 0.4 })).toBe(true);
  });

  it("hides the panel once the main CTA is fully on screen", () => {
    expect(isStickyBarVisible({ intersectionRatio: 1 })).toBe(false);
  });

  it("stays hidden until the CTA has been observed", () => {
    expect(isStickyBarVisible(undefined)).toBe(false);
  });
});
