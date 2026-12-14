import { describe, it, expect } from "vitest";
import { isPushPlace } from "./push-prompt";

describe("isPushPlace", () => {
  it("asks on the shop's pages", () => {
    for (const path of ["/", "/categories/bampera/q7", "/product/bamper-1", "/q7", "/checkouts-guide"]) {
      expect(isPushPlace(path)).toBe(true);
    }
  });

  it("never interrupts checkout, the order confirmation or signing in", () => {
    for (const path of ["/checkout", "/success", "/auth/callback"]) expect(isPushPlace(path)).toBe(false);
  });
});
