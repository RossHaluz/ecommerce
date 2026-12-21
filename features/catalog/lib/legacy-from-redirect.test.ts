import { describe, expect, it } from "vitest";
import { legacyFromRedirect } from "./legacy-from-redirect";

const SITE = "https://audiparts.com.ua";
const target = (path: string) => legacyFromRedirect(new URL(SITE + path))?.toString().replace(SITE, "") ?? null;

describe("legacyFromRedirect", () => {
  it("drops the old breadcrumb ?from= from a product address", () => {
    expect(target("/product/datchyk-ruchky-dverey-8w0927753-3777?from=%2Fpl%2Fcategories%2Fdatchyky")).toBe(
      "/product/datchyk-ruchky-dverey-8w0927753-3777",
    );
  });

  it("keeps the language and every other parameter, so ad tracking survives", () => {
    expect(target("/pl/product/petlya-kapota-4m0823302-478?from=%2Fq7&gclid=abc&utm_source=google")).toBe(
      "/pl/product/petlya-kapota-4m0823302-478?gclid=abc&utm_source=google",
    );
  });

  it("drops an empty ?from= too", () => {
    expect(target("/ru/product/fara-8530?from=")).toBe("/ru/product/fara-8530");
  });

  it("leaves addresses without ?from= alone", () => {
    for (const path of ["/product/fara-8530", "/q7-4m-2015-2019?sortByPrice=asc", "/search?q=from"]) {
      expect(target(path)).toBeNull();
    }
  });
});
