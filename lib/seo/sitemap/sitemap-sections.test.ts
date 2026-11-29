import { describe, expect, it } from "vitest";
import { SITEMAP_SECTIONS, isSitemapSection } from "./sitemap-sections";

const catalog = {
  categories: [{ id: "c1", category_name: "optyka", children: [{ id: "c2", category_name: "fary" }] }],
  products: [
    { product_name: "fara-q7", categories: [{ categoryId: "c2" }], models: [{ model: { modelName: "q7-4m" } }] },
    { product_name: "bez-modeli", categories: [{ categoryId: "c2" }], models: [] },
  ],
};

describe("SITEMAP_SECTIONS", () => {
  it("pages: home, every category and subcategory, models that have products", () => {
    expect(SITEMAP_SECTIONS.pages(catalog)).toEqual(["/", "/categories/optyka", "/categories/fary", "/q7-4m"]);
  });

  it("category-models: only pairs with a product", () => {
    expect(SITEMAP_SECTIONS["category-models"](catalog)).toEqual(["/categories/fary/q7-4m"]);
  });

  it("products: every product", () => {
    expect(SITEMAP_SECTIONS.products(catalog)).toEqual(["/product/fara-q7", "/product/bez-modeli"]);
  });
});

describe("isSitemapSection", () => {
  it("knows the three files and nothing else", () => {
    expect(["pages", "category-models", "products"].every(isSitemapSection)).toBe(true);
    expect(isSitemapSection("toString")).toBe(false);
    expect(isSitemapSection("orders")).toBe(false);
  });
});
