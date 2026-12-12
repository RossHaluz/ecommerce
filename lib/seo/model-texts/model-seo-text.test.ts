import { describe, expect, it } from "vitest";
import { modelSeoText } from "./model-seo-text";
import { MODEL_TEXTS_UK } from "./model-texts.uk";

describe("modelSeoText", () => {
  it("returns the Ukrainian text of a model page that has one", () => {
    expect(modelSeoText("uk", "q7-4m-2015-2019")).toContain("Audi Q7 4M");
  });

  it("has a text for the lines that gather all generations", () => {
    for (const line of ["q7", "q5", "q8", "a6", "a7", "a8"]) {
      expect(modelSeoText("uk", line), line).toContain(`Audi ${line.toUpperCase()}`);
    }
  });

  it("returns nothing for Polish pages and for models without a text", () => {
    expect(modelSeoText("pl", "q7-4m-2015-2019")).toBeUndefined();
    expect(modelSeoText("uk", "a6-s5")).toBeUndefined();
  });

  it("every text splits into paragraphs and ends with the shop's real promises", () => {
    for (const [slug, text] of Object.entries(MODEL_TEXTS_UK)) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
      expect(text.split(/\n{2,}/).length).toBeGreaterThanOrEqual(3);
      expect(text).toContain("14 днів");
    }
  });
});
