import { describe, expect, it } from "vitest";
import { modelSeoText } from "./model-seo-text";
import { MODEL_TEXTS_UK } from "./model-texts.uk";
import { MODEL_TEXTS_RU } from "./model-texts.ru";

describe("modelSeoText", () => {
  it("returns the Ukrainian text of a model page that has one", () => {
    expect(modelSeoText("uk", "q7-4m-2015-2019")).toContain("Audi Q7 4M");
  });

  it("returns the Russian text on /ru pages", () => {
    expect(modelSeoText("ru", "q7")).toContain("Здесь собраны запчасти для всех поколений Audi Q7");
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

  it("every Russian text translates an existing Ukrainian one", () => {
    expect(Object.keys(MODEL_TEXTS_RU).filter((slug) => !(slug in MODEL_TEXTS_UK))).toEqual([]);
  });

  it.each([
    ["uk", MODEL_TEXTS_UK, "14 днів"],
    ["ru", MODEL_TEXTS_RU, "14 дней"],
  ])("every %s text splits into paragraphs and ends with the shop's real promises", (_locale, texts, promise) => {
    for (const [slug, text] of Object.entries(texts)) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
      expect(text.split(/\n{2,}/).length).toBeGreaterThanOrEqual(3);
      expect(text).toContain(promise);
    }
  });
});
