import { describe, expect, it } from "vitest";
import { productHref } from "@/entities/product/model/product-href";
import { productPagePaths } from "./page-paths.mjs";

describe("productPagePaths", () => {
  it("builds the same address the product card links to", () => {
    expect(productPagePaths([{ product_name: "fara-q7-4m-123" }])).toEqual([productHref("fara-q7-4m-123")]);
  });

  it("skips a product without an address", () => {
    expect(productPagePaths([{ product_name: "" }, {}])).toEqual([]);
  });
});
