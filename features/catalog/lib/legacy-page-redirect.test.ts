import { describe, expect, it } from "vitest";
import { legacyPageRedirect } from "./legacy-page-redirect";

const SITE = "https://audiparts.com.ua";
const target = (path: string) => legacyPageRedirect(new URL(SITE + path))?.toString().replace(SITE, "") ?? null;

describe("legacyPageRedirect", () => {
  it("moves the old ?page of a catalog list to its own address", () => {
    expect(target("/q7-4m-2015-2019?page=3")).toBe("/q7-4m-2015-2019/page/3");
    expect(target("/categories/bampera?page=2")).toBe("/categories/bampera/page/2");
    expect(target("/categories/bampera/q8-2018--2023?page=4")).toBe("/categories/bampera/q8-2018--2023/page/4");
    expect(target("/?page=5")).toBe("/page/5");
  });

  it("keeps the language and the filters", () => {
    expect(target("/pl/q8-2024-?page=2&sortByPrice=asc")).toBe("/pl/q8-2024-/page/2?sortByPrice=asc");
    expect(target("/pl?page=2")).toBe("/pl/page/2");
  });

  it("knows every prefixed language, not only /pl", () => {
    expect(target("/ru/categories/bampera?page=2")).toBe("/ru/categories/bampera/page/2");
    expect(target("/ru/q7?page=3&gclid=G1")).toBe("/ru/q7/page/3?gclid=G1");
    expect(target("/ru/categories/bampera/q7?page=1")).toBe("/ru/categories/bampera/q7");
    expect(target("/ru/search?page=2")).toBeNull();
  });

  it("sends page 1 and junk to the list itself", () => {
    expect(target("/categories/kryla?page=1")).toBe("/categories/kryla");
    expect(target("/q8-2024-?page=abc&stockStatus=in_stock")).toBe("/q8-2024-?stockStatus=in_stock");
    expect(target("/pl?page=1")).toBe("/pl");
  });

  it("leaves search, the account and other pages alone", () => {
    for (const path of ["/search?page=2", "/account/orders?page=2", "/contacts?page=2", "/product/fara-8530?page=2", "/q7-4m-2015-2019"]) {
      expect(target(path)).toBeNull();
    }
  });
});
