import { describe, expect, it } from "vitest";
import { listPageHref } from "./list-page-href";

describe("listPageHref", () => {
  it("gives catalog pages their own address and the first page none", () => {
    expect(listPageHref("/q7-4m-2015-2019", "", 2)).toBe("/q7-4m-2015-2019/page/2");
    expect(listPageHref("/q7-4m-2015-2019/page/2", "", 3)).toBe("/q7-4m-2015-2019/page/3");
    expect(listPageHref("/categories/bampera/page/4", "", 1)).toBe("/categories/bampera");
    expect(listPageHref("/", "", 2)).toBe("/page/2");
    expect(listPageHref("/page/2", "", 1)).toBe("/");
  });

  it("carries the filters over and drops a leftover ?page", () => {
    expect(listPageHref("/categories/kryla", "sortByPrice=asc&page=7", 2)).toBe("/categories/kryla/page/2?sortByPrice=asc");
    expect(listPageHref("/q8-2024-/page/3", "stockStatus=in_stock", 1)).toBe("/q8-2024-?stockStatus=in_stock");
  });

  it("keeps search on ?page, which is closed to Google anyway", () => {
    expect(listPageHref("/search", "searchValue=фара", 2)).toBe("/search?searchValue=%D1%84%D0%B0%D1%80%D0%B0&page=2");
    expect(listPageHref("/search/q7-4m-2015-2019", "page=3", 1)).toBe("/search/q7-4m-2015-2019");
  });
});
