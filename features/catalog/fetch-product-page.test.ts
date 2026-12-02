import { describe, expect, it, vi } from "vitest";

vi.mock("@/actions/get-data", () => ({}));

import { toProductPage } from "./fetch-product-page";

describe("toProductPage", () => {
  // Регресія: фасети губились на першій (серверній) сторінці — чипи «Ліва · Matrix» не з'являлись.
  it("keeps the feature counts from the API answer", () => {
    const facets = [{ key: "left", word: "ліва", count: 26 }];
    expect(toProductPage({ products: [], meta: { page: 1, totalPages: 2 }, facets }).facets).toEqual(facets);
  });

  it("has no facets when the API sends none", () => {
    expect(toProductPage({ products: [], meta: {} }, 3)).toMatchObject({ page: 3, totalPages: 3, facets: [] });
  });
});
