import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS, activeFilterCount, clearFilters, filtersQuery, readFilters, toggleFeature } from "./list-filters";

describe("readFilters", () => {
  it("reads sort, stock, features and «with a price» from the address", () => {
    expect(readFilters("?sortByPrice=asc&stockStatus=in_stock&feature=left,matrix&priced=1")).toEqual({
      sort: "asc",
      stock: "in_stock",
      features: ["left", "matrix"],
      priced: true,
    });
  });

  it("falls back to defaults for missing or unknown values", () => {
    expect(readFilters("")).toEqual(DEFAULT_FILTERS);
    expect(readFilters("?sortByPrice=random&stockStatus=x&feature=turbo&priced=yes")).toEqual(DEFAULT_FILTERS);
  });

  it("shows the most viewed parts first by default", () => {
    expect(DEFAULT_FILTERS.sort).toBe("popular");
  });

  it("keeps «new arrivals» as an explicit choice in the address", () => {
    expect(readFilters("?sortByPrice=new").sort).toBe("new");
    expect(filtersQuery("", { ...DEFAULT_FILTERS, sort: "new" })).toBe("?sortByPrice=new");
  });

  it("ignores a repeated feature", () => {
    expect(readFilters("?feature=left,left").features).toEqual(["left"]);
  });
});

describe("filtersQuery", () => {
  it("keeps the search, drops the page and omits defaults", () => {
    expect(filtersQuery("?page=4&searchValue=фара", { ...DEFAULT_FILTERS, sort: "asc" })).toBe(
      "?searchValue=%D1%84%D0%B0%D1%80%D0%B0&sortByPrice=asc"
    );
  });

  it("writes chosen features and «with a price»", () => {
    expect(filtersQuery("", { ...DEFAULT_FILTERS, features: ["left", "matrix"], priced: true })).toBe(
      "?feature=left%2Cmatrix&priced=1"
    );
  });

  it("is empty when everything is default", () => {
    expect(filtersQuery("?page=2&sortByPrice=asc", DEFAULT_FILTERS)).toBe("");
  });

  it("round-trips through the address", () => {
    const chosen = { sort: "desc" as const, stock: "pre_order" as const, features: ["right" as const], priced: true };
    expect(readFilters(filtersQuery("", chosen))).toEqual(chosen);
  });
});

describe("activeFilterCount", () => {
  it("counts only what differs from the defaults, each feature separately", () => {
    expect(activeFilterCount(DEFAULT_FILTERS)).toBe(0);
    expect(activeFilterCount({ sort: "popular", stock: "pre_order", features: ["left", "matrix"], priced: true })).toBe(4);
  });

  it("does not count the sort order — it narrows nothing and has its own button", () => {
    expect(activeFilterCount({ ...DEFAULT_FILTERS, sort: "asc" })).toBe(0);
  });
});

describe("clearFilters", () => {
  it("drops every filter but keeps the chosen sort order", () => {
    expect(clearFilters({ sort: "asc", stock: "in_stock", features: ["left"], priced: true })).toEqual({ ...DEFAULT_FILTERS, sort: "asc" });
  });
});

describe("toggleFeature", () => {
  it("adds a feature and removes it on the second tap", () => {
    const once = toggleFeature(DEFAULT_FILTERS, "left");
    expect(once.features).toEqual(["left"]);
    expect(toggleFeature(once, "left").features).toEqual([]);
  });
});
