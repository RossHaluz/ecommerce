import { describe, it, expect } from "vitest";
import { isOneTapPlace } from "./one-tap-place";

describe("isOneTapPlace", () => {
  it("offers «Продовжити як …» on the shop's pages, checkout included", () => {
    for (const path of ["/", "/categories/bampera/q7", "/product/bamper-1", "/checkout", "/authors"]) {
      expect(isOneTapPlace(path)).toBe(true);
    }
  });

  it("stays away from the Google return page, which is signing in already", () => {
    expect(isOneTapPlace("/auth/callback")).toBe(false);
    expect(isOneTapPlace("/auth")).toBe(false);
  });
});
