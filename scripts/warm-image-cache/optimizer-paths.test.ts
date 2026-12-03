import { describe, expect, it } from "vitest";
import { isQuietHour, optimizerPaths } from "./optimizer-paths.mjs";

describe("optimizerPaths", () => {
  it("builds the browser's optimizer address for the first photo at every width", () => {
    const paths = optimizerPaths([{ images: [{ url: "a_1.webp" }, { url: "a_2.webp" }] }], "https://api.example", [640, 1080]);
    expect(paths).toEqual([
      "/_next/image?url=https%3A%2F%2Fapi.example%2Fproducts%2Fa_1.webp&w=640&q=75",
      "/_next/image?url=https%3A%2F%2Fapi.example%2Fproducts%2Fa_1.webp&w=1080&q=75",
    ]);
  });

  it("skips a product without photos", () => {
    expect(optimizerPaths([{ images: [] }, {}], "https://api.example")).toEqual([]);
  });
});

describe("isQuietHour", () => {
  it("is true at night in Kyiv and false in the morning", () => {
    expect(isQuietHour(new Date("2026-12-03T01:30:00Z"))).toBe(true); // 03:30 Kyiv
    expect(isQuietHour(new Date("2026-12-03T05:00:00Z"))).toBe(false); // 07:00 Kyiv
  });
});
