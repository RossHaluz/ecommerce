import { describe, expect, it } from "vitest";
import { pickListQuery } from "./list-query";

describe("pickListQuery", () => {
  it("keeps known list filters", () => {
    expect(pickListQuery({ sortByPrice: "asc", stockStatus: "in_stock" })).toEqual({ sortByPrice: "asc", stockStatus: "in_stock" });
  });

  it("drops unknown keys, empty values and non-strings coming from the browser", () => {
    expect(pickListQuery({ sortByPrice: "", stockStatus: 5, storeId: "other", __proto__: "x" })).toEqual({});
    expect(pickListQuery(undefined)).toEqual({});
  });
});
