import { describe, expect, it } from "vitest";
import { buildAlternates, ukrainianOriginalAlternates } from "./alternates";

describe("buildAlternates", () => {
  it("points canonical at the page itself, not the home page", () => {
    expect(buildAlternates("/categories/bampera", "uk").canonical).toBe("/categories/bampera");
    expect(buildAlternates("/categories/bampera", "ru").canonical).toBe("/ru/categories/bampera");
    expect(buildAlternates("/categories/bampera", "pl").canonical).toBe("/pl/categories/bampera");
  });

  it("lists the Ukrainian and Russian versions, never the noindex Polish one", () => {
    expect(buildAlternates("/categories/bampera/q7", "pl").languages).toEqual({
      "uk-UA": "/categories/bampera/q7",
      "ru-UA": "/ru/categories/bampera/q7",
      "x-default": "/categories/bampera/q7",
    });
  });

  it("handles the home page", () => {
    expect(buildAlternates("/", "uk").canonical).toBe("/");
    expect(buildAlternates("/", "ru").canonical).toBe("/ru");
    expect(buildAlternates("/", "pl").canonical).toBe("/pl");
  });
});

describe("ukrainianOriginalAlternates", () => {
  it("sends Google from a copy in any language to the Ukrainian page, and lists only that page", () => {
    expect(ukrainianOriginalAlternates("/product/fara-q7")).toEqual({
      canonical: "/product/fara-q7",
      languages: { "uk-UA": "/product/fara-q7", "x-default": "/product/fara-q7" },
    });
  });
});
