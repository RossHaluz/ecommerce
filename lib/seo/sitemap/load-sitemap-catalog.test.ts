import { beforeEach, describe, expect, it, vi } from "vitest";
import { getCategories } from "@/actions/get-data";
import { fetchModelFamilies, getFullCatalog } from "@/lib/api";
import { loadSitemapCatalog } from "./load-sitemap-catalog";

vi.mock("@/actions/get-data", () => ({ getCategories: vi.fn() }));
vi.mock("@/lib/api", () => ({ fetchModelFamilies: vi.fn(), getFullCatalog: vi.fn() }));

const categories = [{ id: "c1", category_name: "optyka" }];
const products = [{ product_name: "fara-q7", models: [] }];
const modelLines = [{ name: "Q7", modelName: "q7", generations: [] }];

describe("loadSitemapCatalog", () => {
  beforeEach(() => {
    vi.mocked(getCategories).mockResolvedValue(categories as never);
    vi.mocked(getFullCatalog).mockResolvedValue({ products, meta: {} } as never);
    vi.mocked(fetchModelFamilies).mockResolvedValue(modelLines);
  });

  it("returns the categories, the products and the model lines", async () => {
    expect(await loadSitemapCatalog()).toEqual({ categories, products, modelLines });
  });

  it("refuses to build a sitemap without the model lines rather than drop their pages", async () => {
    vi.mocked(fetchModelFamilies).mockRejectedValue(new Error("502"));
    await expect(loadSitemapCatalog()).rejects.toThrow();
  });

  it("refuses to build a truncated sitemap when products did not load", async () => {
    vi.mocked(getFullCatalog).mockResolvedValue(null as never);
    await expect(loadSitemapCatalog()).rejects.toThrow();
  });

  it("refuses to build a truncated sitemap when categories did not load", async () => {
    vi.mocked(getCategories).mockResolvedValue(null as never);
    await expect(loadSitemapCatalog()).rejects.toThrow();
  });
});
