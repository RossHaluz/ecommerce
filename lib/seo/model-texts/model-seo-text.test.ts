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
    for (const line of ["q7", "q5", "q8", "a4", "a6", "a7", "a8"]) {
      expect(modelSeoText("uk", line), line).toContain(`Audi ${line.toUpperCase()}`);
    }
  });

  it.each([
    ["a4-b9-2016-2022", "8W0"],
    ["a4-b8-2012-2016", "8K0"],
    ["a4-b8-2008-2012", "8K0"],
    ["q3-2018-", "83A"],
    ["q7-4l-2010-2015", "4L0"],
    ["q7-4l-2005-2010", "4L0"],
    ["a8-d4-2015-2018", "4H0"],
  ])("names the catalogue's OE prefix on %s in both languages", (slug, prefix) => {
    expect(modelSeoText("uk", slug)).toContain(prefix);
    expect(modelSeoText("ru", slug)).toContain(prefix);
  });

  it("every Ukrainian text has a Russian version, because /ru model pages are indexed too", () => {
    expect(Object.keys(MODEL_TEXTS_UK).filter((slug) => !(slug in MODEL_TEXTS_RU))).toEqual([]);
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
