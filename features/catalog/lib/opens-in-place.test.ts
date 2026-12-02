import { describe, expect, it } from "vitest";
import { opensInPlace, type ClickLike } from "./opens-in-place";

const link = { closest: () => ({}) };
const plain: ClickLike = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, defaultPrevented: false, target: link };

describe("opensInPlace", () => {
  it("is true for a plain left click on a link", () => {
    expect(opensInPlace(plain)).toBe(true);
  });

  it("is false when the link opens in another tab or window", () => {
    expect(opensInPlace({ ...plain, metaKey: true })).toBe(false);
    expect(opensInPlace({ ...plain, ctrlKey: true })).toBe(false);
    expect(opensInPlace({ ...plain, shiftKey: true })).toBe(false);
    expect(opensInPlace({ ...plain, button: 1 })).toBe(false);
  });

  it("is false outside a link (the buy or favourite button) and when the click was cancelled", () => {
    expect(opensInPlace({ ...plain, target: { closest: () => null } })).toBe(false);
    expect(opensInPlace({ ...plain, target: null })).toBe(false);
    expect(opensInPlace({ ...plain, defaultPrevented: true })).toBe(false);
  });
});
