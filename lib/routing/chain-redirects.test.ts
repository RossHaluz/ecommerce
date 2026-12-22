import { describe, expect, it } from "vitest";
import { chainRedirects } from "./chain-redirects";
import { PERMANENT_REWRITES } from "./permanent-rewrites";

const SITE = "https://audiparts.com.ua";
const target = (path: string) => chainRedirects(new URL(SITE + path), PERMANENT_REWRITES)?.toString().replace(SITE, "") ?? null;

describe("chainRedirects with the site's permanent rewrites", () => {
  it("takes /uk/…?from= to the clean address in one step", () => {
    expect(target("/uk/product/nakladka-podlokitnyka-80b863311a-5392?from=%2Fcategories%2Fsalon")).toBe(
      "/product/nakladka-podlokitnyka-80b863311a-5392",
    );
  });

  it("strips /uk before reading ?page=, so an old /uk list page also lands in one step", () => {
    expect(target("/uk/categories/kapoty?page=3")).toBe("/categories/kapoty/page/3");
  });

  it("keeps ad parameters", () => {
    expect(target("/product/fara-8530?from=%2Fq7&gclid=abc")).toBe("/product/fara-8530?gclid=abc");
  });

  it("leaves a current address alone", () => {
    expect(target("/product/fara-8530")).toBeNull();
    expect(target("/pl/categories/kapoty")).toBeNull();
  });
});
