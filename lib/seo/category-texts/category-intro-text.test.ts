import { describe, expect, it } from "vitest";
import { categoryIntroText } from "./category-intro-text";
import { CATEGORY_INTRO_TEXTS_RU } from "./category-intro-texts.ru";

describe("categoryIntroText", () => {
  it("keeps the database text on Ukrainian pages", () => {
    expect(categoryIntroText("uk", "dzerkala", "Дзеркала Audi")).toBe("Дзеркала Audi");
  });

  it("shows nothing on a Ukrainian page whose category has no description", () => {
    expect(categoryIntroText("uk", "akustyka", "")).toBeUndefined();
    expect(categoryIntroText("uk", "akustyka", null)).toBeUndefined();
  });

  it("gives Russian pages the Russian text instead of the Ukrainian database one", () => {
    expect(categoryIntroText("ru", "dzerkala", "Дзеркала Audi")).toMatch(/^Зеркала Audi/);
  });

  it("shows nothing for a Russian category without a translation, and nothing on the noindex Polish pages", () => {
    expect(categoryIntroText("ru", "akustyka", "")).toBeUndefined();
    expect(categoryIntroText("pl", "dzerkala", "Дзеркала Audi")).toBeUndefined();
  });

  it("has no Ukrainian-only letters left in any Russian text", () => {
    for (const [slug, text] of Object.entries(CATEGORY_INTRO_TEXTS_RU)) expect(text, slug).not.toMatch(/[іїєґІЇЄҐ]/);
  });
});
