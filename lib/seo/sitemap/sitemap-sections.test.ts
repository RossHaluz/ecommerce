import { describe, expect, it, vi } from "vitest";
import { SITEMAP_SECTIONS, isSitemapSection } from "./sitemap-sections";

vi.mock("@/entities/product/model/product-image-url", () => ({
  productImageUrl: (url?: string) => (url ? `https://api.audiparts.test/products/${url}` : null),
}));

const catalog = {
  categories: [
    { id: "c1", category_name: "optyka", children: [{ id: "c2", category_name: "fary" }] },
    { id: "c3", category_name: "kuzov", children: [{ id: "c4", category_name: "bamper-komplekt", children: [{ id: "c5", category_name: "reshitky-radiatora" }] }] },
  ],
  products: [
    {
      product_name: "fara-q7",
      categories: [{ categoryId: "c2" }],
      models: [{ model: { modelName: "q7-4m" } }],
      updatedAt: "2026-11-23T09:10:08.613Z",
      images: [{ url: "8530-1.jpg" }, { url: "8530-2.jpg" }],
    },
    { product_name: "bez-modeli", categories: [{ categoryId: "c2" }], models: [], updatedAt: "not a date" },
  ],
  modelLines: [{ modelName: "q7", generations: [{ modelName: "q7-4m" }, { modelName: "q7-4l" }] }],
};

const paths = (entries: { path: string }[]) => entries.map(({ path }) => path);

describe("SITEMAP_SECTIONS", () => {
  it("pages: home, info pages, every category at every level, models and model lines that have products", () => {
    expect(paths(SITEMAP_SECTIONS.pages(catalog))).toEqual([
      "/",
      "/vin",
      "/about",
      "/delivery",
      "/returns",
      "/contacts",
      "/categories/optyka",
      "/categories/fary",
      "/categories/kuzov",
      "/categories/bamper-komplekt",
      "/categories/reshitky-radiatora",
      "/q7-4m",
      "/q7",
    ]);
  });

  it("ru-pages / ru-category-models: the same pages under /ru, and the home page as /ru", () => {
    expect(paths(SITEMAP_SECTIONS["ru-pages"](catalog)).slice(0, 3)).toEqual(["/ru", "/ru/vin", "/ru/about"]);
    expect(paths(SITEMAP_SECTIONS["ru-category-models"](catalog))).toEqual(["/ru/categories/fary/q7-4m", "/ru/categories/fary/q7"]);
  });

  it("category-models: a third-level category gets its model pages too", () => {
    const grille = { product_name: "reshitka-a6", categories: [{ categoryId: "c5" }], models: [{ model: { modelName: "a6-c7" } }] };
    expect(paths(SITEMAP_SECTIONS["category-models"]({ ...catalog, products: [grille] }))).toEqual(["/categories/reshitky-radiatora/a6-c7"]);
  });

  it("category-models: only pairs with a product", () => {
    expect(paths(SITEMAP_SECTIONS["category-models"](catalog))).toEqual(["/categories/fary/q7-4m", "/categories/fary/q7"]);
  });

  it("products: every product, with the day it changed and its photos for Google Images", () => {
    expect(SITEMAP_SECTIONS.products(catalog)).toEqual([
      {
        path: "/product/fara-q7",
        lastmod: "2026-11-23",
        images: ["https://api.audiparts.test/products/8530-1.jpg", "https://api.audiparts.test/products/8530-2.jpg"],
      },
      // A broken date is left out: an invalid <lastmod> makes Google reject the whole file.
      { path: "/product/bez-modeli", lastmod: undefined, images: [] },
    ]);
  });
});

describe("isSitemapSection", () => {
  it("knows the three files and nothing else", () => {
    expect(["pages", "category-models", "products"].every(isSitemapSection)).toBe(true);
    expect(isSitemapSection("toString")).toBe(false);
    expect(isSitemapSection("orders")).toBe(false);
  });
});
