import { describe, expect, it } from "vitest";
import { sameUrlListParams } from "./url-list-params";

describe("sameUrlListParams", () => {
  it("treats a fresh copy of the same address as unchanged", () => {
    expect(sameUrlListParams({ params: { page: 1 }, search: "" }, { params: { page: 1 }, search: "" })).toBe(true);
  });

  it("sees a changed filter", () => {
    expect(
      sameUrlListParams({ params: { page: 1 }, search: "" }, { params: { page: 1, sortByPrice: "asc" }, search: "sortByPrice=asc" }),
    ).toBe(false);
  });

  it("sees a changed query string even when the list params match", () => {
    expect(sameUrlListParams({ params: { page: 1 }, search: "" }, { params: { page: 1 }, search: "utm_source=google" })).toBe(false);
  });
});
