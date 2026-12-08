import { describe, expect, it } from "vitest";
import { lowestPriceUah } from "./lowest-price-uah";

describe("lowestPriceUah", () => {
  it("takes the cheapest priced part in stock, in hryvnias at the shop rate", () => {
    const products = [
      { price: "300", quantity: 1 },
      { price: "200", quantity: 2 },
      { price: "100", quantity: 0 },
    ];
    expect(lowestPriceUah(products, 42.5)).toBe(8500);
  });

  it("is null when every part is «price on request» or there is no rate", () => {
    expect(lowestPriceUah([{ price: "0", quantity: 1 }], 42.5)).toBeNull();
    expect(lowestPriceUah([{ price: "200", quantity: 1 }], null)).toBeNull();
  });
});
