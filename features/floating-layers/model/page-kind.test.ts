import { describe, expect, it } from "vitest";
import { hasBottomNav, pageKind } from "./page-kind";

describe("pageKind", () => {
  it("reads the page from the address in any language", () => {
    expect(pageKind("/")).toBe("home");
    expect(pageKind("/pl")).toBe("home");
    expect(pageKind("/page/2")).toBe("home");
    expect(pageKind("/product/bamper-994")).toBe("product");
    expect(pageKind("/ru/product/bamper-994")).toBe("product");
    expect(pageKind("/cart")).toBe("cart");
    expect(pageKind("/pl/checkout")).toBe("checkout");
    expect(pageKind("/search")).toBe("search");
    expect(pageKind("/vin")).toBe("vin");
    expect(pageKind("/returns")).toBe("info");
    expect(pageKind("/success")).toBe("orderDone");
  });

  it("treats a model address on the root as a list, like a category", () => {
    for (const path of ["/q7", "/q7-4m-2020-2024", "/ru/q5", "/categories/bampera", "/categories/bampera/q7/page/3"]) {
      expect(pageKind(path)).toBe("list");
    }
  });

  it("knows which pages carry the phone's bottom menu", () => {
    expect(hasBottomNav(pageKind("/pl"))).toBe(true);
    expect(hasBottomNav(pageKind("/q7"))).toBe(true);
    expect(hasBottomNav(pageKind("/page/2"))).toBe(true);
    expect(hasBottomNav(pageKind("/search"))).toBe(false);
    expect(hasBottomNav(pageKind("/product/fara-1"))).toBe(false);
  });
});
