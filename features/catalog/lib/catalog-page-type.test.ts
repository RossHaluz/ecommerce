import { describe, expect, it } from "vitest";
import { catalogPageType } from "./catalog-page-type";

describe("catalogPageType", () => {
  it.each([
    [{ categoryId: "optyka", modelId: "q7-4m" }, undefined, "category_model"],
    [{ categoryId: "optyka" }, undefined, "category"],
    [{ modelId: "q7-4m" }, undefined, "model"],
    [{}, undefined, "home"],
    [{ modelId: "q7-4m" }, "фара", "search"],
    [{}, "4M0945075B", "search"],
  ] as const)("%o + %s → %s", (scope, searchValue, expected) => {
    expect(catalogPageType(scope, searchValue)).toBe(expected);
  });
});
