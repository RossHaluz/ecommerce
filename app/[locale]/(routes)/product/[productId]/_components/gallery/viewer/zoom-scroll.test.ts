import { describe, expect, it } from "vitest";
import { zoomScrollOffset } from "./zoom-scroll";

const box = { width: 400, height: 600 };

describe("zoomScrollOffset", () => {
  it("centres the tapped point", () => {
    expect(zoomScrollOffset({ x: 200, y: 300 }, box, 2)).toEqual({ left: 200, top: 300 });
  });

  it("never scrolls before the photo's top-left corner", () => {
    expect(zoomScrollOffset({ x: 10, y: 10 }, box, 2)).toEqual({ left: 0, top: 0 });
  });

  it("never scrolls past the photo's bottom-right corner", () => {
    expect(zoomScrollOffset({ x: 395, y: 595 }, box, 2)).toEqual({ left: 400, top: 600 });
  });
});
