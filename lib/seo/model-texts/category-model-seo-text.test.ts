import { describe, expect, it } from "vitest";
import { categoryModelSeoText } from "./category-model-seo-text";
import { CATEGORY_MODEL_TEXTS_UK } from "./category-model-texts.uk";
import { CATEGORY_MODEL_TEXTS_RU } from "./category-model-texts.ru";

describe("categoryModelSeoText", () => {
  it("returns the Ukrainian text of a part × line page that has one", () => {
    expect(categoryModelSeoText("uk", "bampera", "q7")).toContain("Бампери Audi Q7");
  });

  it("returns the Russian text on /ru pages", () => {
    expect(categoryModelSeoText("ru", "bampera", "q7")).toContain("Бамперы Audi Q7");
  });

  it("returns the text of a generation page that has its own one", () => {
    expect(categoryModelSeoText("uk", "fary-peredni", "q7-4m-2020-2024")).toContain("Audi Q7 4M після рестайлінгу");
  });

  it("returns nothing for Polish pages and for pairs without a text", () => {
    expect(categoryModelSeoText("pl", "bampera", "q7")).toBeUndefined();
    expect(categoryModelSeoText("uk", "bampera", "q7-4m-2015-2019")).toBeUndefined();
    expect(categoryModelSeoText("ru", "bampera", "q7-4m-2015-2019")).toBeUndefined();
  });

  it("gives the Russian series pages their own text", () => {
    expect(categoryModelSeoText("ru", "kapoty", "q7")).toContain("Капоты Audi Q7");
    expect(categoryModelSeoText("ru", "dzerkala", "q5")).toContain("Зеркала Audi Q5");
  });

  it("every Russian text translates an existing Ukrainian one", () => {
    expect(Object.keys(CATEGORY_MODEL_TEXTS_RU).filter((key) => !(key in CATEGORY_MODEL_TEXTS_UK))).toEqual([]);
  });

  it("every Ukrainian page has its Russian text, so /ru never loses the section a /uk page has", () => {
    expect(Object.keys(CATEGORY_MODEL_TEXTS_UK).filter((key) => !(key in CATEGORY_MODEL_TEXTS_RU))).toEqual([]);
  });

  it.each([
    ["uk", CATEGORY_MODEL_TEXTS_UK, "14 днів"],
    ["ru", CATEGORY_MODEL_TEXTS_RU, "14 дней"],
  ])("every %s text names its line, splits into paragraphs and ends with the shop's real promises", (_locale, texts, promise) => {
    for (const [key, text] of Object.entries(texts)) {
      const [category, model] = key.split("/");
      // "e-tron" is the one line whose name itself contains a hyphen.
      const line = model.match(/^(e-tron|[a-z0-9]+)/)![1];
      expect(category).toMatch(/^[a-z0-9-]+$/);
      expect(text.toLowerCase(), key).toContain(`audi ${line}`);
      expect(text.split(/\n{2,}/).length).toBeGreaterThanOrEqual(3);
      expect(text).toContain(promise);
    }
  });
});
