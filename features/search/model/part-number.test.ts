import { describe, it, expect } from "vitest";
import { looksLikePartNumber } from "./part-number";

describe("looksLikePartNumber", () => {
  it("recognises our article and a piece of an OE number, however it is spaced", () => {
    expect(looksLikePartNumber("8530")).toBe(true);
    expect(looksLikePartNumber("821106")).toBe(true);
    expect(looksLikePartNumber("821 106")).toBe(true);
  });

  it("recognises a whole OE number, also typed in parts", () => {
    expect(looksLikePartNumber("4M0821106D")).toBe(true);
    expect(looksLikePartNumber("4m0 821106 d")).toBe(true);
  });

  it("leaves words and models to the ordinary search", () => {
    expect(looksLikePartNumber("фара q8")).toBe(false);
    expect(looksLikePartNumber("q7")).toBe(false);
    expect(looksLikePartNumber("фара 4560")).toBe(false);
    expect(looksLikePartNumber("")).toBe(false);
    expect(looksLikePartNumber(" - ")).toBe(false);
  });
});
