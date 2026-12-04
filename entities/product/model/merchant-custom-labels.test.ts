import { describe, expect, it } from "vitest";
import { popularityLabel, priceBandLabel } from "./merchant-custom-labels";

describe("priceBandLabel", () => {
  it("puts a price into its band, bounds inclusive from below", () => {
    expect(priceBandLabel(300)).toBe("price-0-1k");
    expect(priceBandLabel(1000)).toBe("price-1k-3k");
    expect(priceBandLabel(2999)).toBe("price-1k-3k");
    expect(priceBandLabel(3000)).toBe("price-3k-10k");
    expect(priceBandLabel(22675)).toBe("price-10k-plus");
  });
});

describe("popularityLabel", () => {
  it("splits parts by customer views over 30 days", () => {
    expect(popularityLabel(12)).toBe("popular");
    expect(popularityLabel(5)).toBe("popular");
    expect(popularityLabel(4)).toBe("viewed");
    expect(popularityLabel(0)).toBe("not-viewed");
    expect(popularityLabel(undefined)).toBe("not-viewed");
  });
});
