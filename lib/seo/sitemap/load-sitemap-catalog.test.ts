import { beforeEach, describe, expect, it, vi } from "vitest";
import { getAllProducts, getCategories } from "@/actions/get-data";
import { loadSitemapCatalog } from "./load-sitemap-catalog";

vi.mock("@/actions/get-data", () => ({ getAllProducts: vi.fn(), getCategories: vi.fn() }));

const categories = [{ id: "c1", category_name: "optyka" }];
const products = [{ product_name: "fara-q7", models: [] }];

describe("loadSitemapCatalog", () => {
  beforeEach(() => {
    vi.mocked(getCategories).mockResolvedValue(categories as never);
    vi.mocked(getAllProducts).mockResolvedValue({ products, meta: {} } as never);
  });

  it("returns the categories and the products", async () => {
    expect(await loadSitemapCatalog()).toEqual({ categories, products });
  });

  it("refuses to build a truncated sitemap when products did not load", async () => {
    vi.mocked(getAllProducts).mockResolvedValue(null as never);
    await expect(loadSitemapCatalog()).rejects.toThrow();
  });

  it("refuses to build a truncated sitemap when categories did not load", async () => {
    vi.mocked(getCategories).mockResolvedValue(null as never);
    await expect(loadSitemapCatalog()).rejects.toThrow();
  });
});
