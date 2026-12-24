import { describe, expect, it } from "vitest";
import { realOeNumber } from "./oe-number";

describe("realOeNumber", () => {
  it("keeps a real OE number, tidying its spaces", () => {
    expect(realOeNumber("  4M0  807 511 ")).toBe("4M0 807 511");
    expect(realOeNumber("8W0927753")).toBe("8W0927753");
  });

  it("drops placeholders: a model code or a stub is not a part number", () => {
    expect(realOeNumber("8MA")).toBe("");
    expect(realOeNumber("4M0")).toBe("");
    expect(realOeNumber("-")).toBe("");
    expect(realOeNumber(null)).toBe("");
  });
});
