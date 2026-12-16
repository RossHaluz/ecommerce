import { describe, it, expect } from "vitest";
import { mayInterrupt } from "./may-interrupt";

describe("mayInterrupt", () => {
  it("allows prompts while someone browses the shop", () => {
    for (const path of ["/", "/categories", "/categories/bampera/q7", "/q7", "/search", "/authors", "/checkouts-guide", "/products"]) {
      expect(mayInterrupt(path)).toBe(true);
    }
  });

  // With One Tap and the notifications window on these pages (14.12 evening on), add-to-cart fell from 2–6 a day to 1 in 1.5 days.
  it("keeps them off the purchase path and the sign-in pages", () => {
    for (const path of ["/product/bamper-1", "/cart", "/checkout", "/success", "/auth", "/auth/callback"]) {
      expect(mayInterrupt(path)).toBe(false);
    }
  });
});
