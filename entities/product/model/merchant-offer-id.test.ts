import { describe, expect, it } from "vitest";
import { merchantOfferId } from "./merchant-offer-id";

describe("merchantOfferId", () => {
  it("names the offer by its article", () => {
    expect(merchantOfferId({ article: " 8530 ", product_name: "komplekt-far-8530" })).toBe("8530");
  });

  it("falls back to the slug when the part has no article", () => {
    expect(merchantOfferId({ article: "", product_name: "komplekt-far-8530" })).toBe("komplekt-far-8530");
    expect(merchantOfferId({ article: null, product_name: "komplekt-far-8530" })).toBe("komplekt-far-8530");
  });
});
