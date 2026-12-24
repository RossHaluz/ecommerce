import { describe, expect, it } from "vitest";
import { bottomBarSpace } from "./bottom-bar-space";

describe("bottomBarSpace", () => {
  it("leaves room for the buy bar on a product and for the bottom menu on home and lists", () => {
    expect(bottomBarSpace("product")).toBe("max-lg:pb-24");
    expect(bottomBarSpace("home")).toBe("max-lg:pb-16");
    expect(bottomBarSpace("list")).toBe("max-lg:pb-16");
  });

  it("adds nothing where no bar is pinned to the bottom", () => {
    expect(bottomBarSpace("info")).toBe("");
    expect(bottomBarSpace("search")).toBe("");
  });
});
