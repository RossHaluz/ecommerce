import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const api = vi.hoisted(() => ({ fetchCategoryProducts: vi.fn(), fetchModelDetails: vi.fn() }));
vi.mock("@/lib/api", () => api);

import { ApiError } from "@/lib/api/http";
import { loadCategoryModel } from "./load-category-model";

const pair = { products: [{ id: "p1" }], category: { name: "Бампери" }, meta: { totalPages: 1 } };
const model = { name: "Q7" };

describe("loadCategoryModel", () => {
  beforeEach(() => {
    api.fetchCategoryProducts.mockReset().mockResolvedValue(pair);
    api.fetchModelDetails.mockReset().mockResolvedValue(model);
  });

  it("loads the pair and its model, asking for the page both callers share", async () => {
    await expect(loadCategoryModel("bampera", "q7", 2)).resolves.toEqual([pair, model]);
    expect(api.fetchCategoryProducts).toHaveBeenCalledWith({ categorySlug: "bampera", modelSlug: "q7", page: "2", pageSize: 52 });
  });

  it("is a 404 for a model or category that does not exist, not a 200 noindex page", async () => {
    api.fetchCategoryProducts.mockRejectedValue(new ApiError(404, "/category/x/bampera/zzz"));
    await expect(loadCategoryModel("bampera", "zzz", 1)).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("throws on a backend outage instead of an empty pair the cache would keep for hours", async () => {
    const outage = new ApiError(502, "/category/x/bampera/q7");
    api.fetchCategoryProducts.mockRejectedValue(outage);
    await expect(loadCategoryModel("bampera", "q7", 1)).rejects.toBe(outage);

    api.fetchCategoryProducts.mockResolvedValue(pair);
    api.fetchModelDetails.mockRejectedValue(new ApiError(500, "/model/x/q7"));
    await expect(loadCategoryModel("bampera", "q7", 1)).rejects.toThrow();
  });

  it("returns an existing pair with no parts as it is: the page marks it noindex", async () => {
    const empty = { products: [], category: { name: "Пороги" }, meta: { totalPages: 1 } };
    api.fetchCategoryProducts.mockResolvedValue(empty);
    await expect(loadCategoryModel("porogy", "a4-b9-2016-2022", 1)).resolves.toEqual([empty, model]);
  });
});
