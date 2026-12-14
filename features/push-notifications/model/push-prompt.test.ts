import { describe, it, expect } from "vitest";
import { ASK_AGAIN_DAYS, isAskDue, isPushPlace, parseAskedAt } from "./push-prompt";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 14);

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

describe("when to ask again", () => {
  it("asks a browser it never asked", () => {
    expect(isAskDue(parseAskedAt(null), NOW)).toBe(true);
  });

  it("waits a month after asking", () => {
    expect(isAskDue(NOW, NOW + (ASK_AGAIN_DAYS - 1) * DAY)).toBe(false);
    expect(isAskDue(NOW, NOW + ASK_AGAIN_DAYS * DAY)).toBe(true);
  });

  it("treats anything it did not write as never asked", () => {
    for (const stored of ["", "soon", "-5", "NaN"]) expect(parseAskedAt(stored)).toBeNull();
    expect(parseAskedAt(String(NOW))).toBe(NOW);
  });
});
