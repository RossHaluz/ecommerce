import { describe, expect, it } from "vitest";
import { defaultLocaleRedirect } from "./default-locale-redirect";

const redirect = (path: string) => defaultLocaleRedirect(new URL(`https://audiparts.com.ua${path}`))?.toString() ?? null;

describe("defaultLocaleRedirect", () => {
  it("drops the /uk prefix and keeps the rest of the address", () => {
    expect(redirect("/uk")).toBe("https://audiparts.com.ua/");
    expect(redirect("/uk/")).toBe("https://audiparts.com.ua/");
    expect(redirect("/uk/categories/bampera/page/2")).toBe("https://audiparts.com.ua/categories/bampera/page/2");
    expect(redirect("/uk/q7-4m-2015-2019?sort=asc")).toBe("https://audiparts.com.ua/q7-4m-2015-2019?sort=asc");
  });

  it("leaves addresses without the prefix alone, including look-alikes and other locales", () => {
    expect(redirect("/")).toBeNull();
    expect(redirect("/pl/categories/bampera")).toBeNull();
    expect(redirect("/ukraine-delivery")).toBeNull();
    expect(redirect("/product/uk-8530")).toBeNull();
  });
});
