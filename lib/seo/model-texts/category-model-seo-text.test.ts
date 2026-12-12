import { describe, expect, it } from "vitest";
import { categoryModelSeoText } from "./category-model-seo-text";
import { CATEGORY_MODEL_TEXTS_UK } from "./category-model-texts.uk";

describe("categoryModelSeoText", () => {
  it("returns the Ukrainian text of a part × line page that has one", () => {
    expect(categoryModelSeoText("uk", "bampera", "q7")).toContain("Бампери Audi Q7");
  });

  it("returns nothing for Polish pages and for pairs without a text", () => {
    expect(categoryModelSeoText("pl", "bampera", "q7")).toBeUndefined();
    expect(categoryModelSeoText("uk", "bampera", "q7-4m-2015-2019")).toBeUndefined();
  });

  it("every text names its line, splits into paragraphs and ends with the shop's real promises", () => {
    for (const [key, text] of Object.entries(CATEGORY_MODEL_TEXTS_UK)) {
      const [category, line] = key.split("/");
      expect(category).toMatch(/^[a-z0-9-]+$/);
      expect(text, key).toContain(`Audi ${line.toUpperCase()}`);
      expect(text.split(/\n{2,}/).length).toBeGreaterThanOrEqual(3);
      expect(text).toContain("14 днів");
    }
  });
});
