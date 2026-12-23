import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import middleware from "./middleware";

const SITE = "https://audiparts.com.ua";
const hit = (path: string) => middleware(new NextRequest(SITE + path));
const location = (path: string) => hit(path).headers.get("location")?.replace(SITE, "") ?? null;

/** Follows redirects the way Googlebot does: the final address and how many hops it took. */
const follow = (path: string) => {
  let current = path;
  for (let hops = 0; hops < 5; hops += 1) {
    const response = hit(current);
    if (![301, 307, 308].includes(response.status)) return { path: current, hops };
    current = response.headers.get("location")!.replace(SITE, "");
  }
  throw new Error(`redirect loop from ${path}`);
};

describe("middleware: old ?from= addresses", () => {
  it("moves a product address permanently (308), not temporarily", () => {
    const response = hit("/product/fara-8530?from=%2Fcategories%2Foptyka");

    expect(response.status).toBe(308);
    expect(location("/product/fara-8530?from=%2Fcategories%2Foptyka")).toBe("/product/fara-8530");
  });

  it("keeps the language prefix and the ad parameters", () => {
    expect(location("/ru/product/fara-8530?from=%2Fq7&gclid=abc&utm_source=google")).toBe(
      "/ru/product/fara-8530?gclid=abc&utm_source=google",
    );
    expect(location("/pl/product/fara-8530?from=")).toBe("/pl/product/fara-8530");
  });

  it("does not redirect an address without ?from=", () => {
    expect([301, 307, 308]).not.toContain(hit("/product/fara-8530?gclid=abc").status);
  });

  it("reaches the clean address in a single hop when ?from= meets another old form (?page=, /uk/)", () => {
    expect(follow("/categories/optyka?page=2&from=%2Fq7")).toEqual({ path: "/categories/optyka/page/2", hops: 1 });
    expect(follow("/uk/product/fara-8530?from=%2Fq7")).toEqual({ path: "/product/fara-8530", hops: 1 });
    expect(follow("/ru/categories/optyka?page=2&from=%2Fq7")).toEqual({ path: "/ru/categories/optyka/page/2", hops: 1 });
  });
});
