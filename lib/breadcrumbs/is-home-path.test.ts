import { describe, expect, it } from "vitest";
import { isHomePath } from "./is-home-path";

describe("isHomePath", () => {
  it("is the home page in the browser and in the server render alike", () => {
    expect(isHomePath("/", "uk")).toBe(true);
    expect(isHomePath("/uk", "uk")).toBe(true);
  });

  it("treats every language's home the same", () => {
    expect(isHomePath("/ru", "ru")).toBe(true);
    expect(isHomePath("/pl/", "pl")).toBe(true);
  });

  it("is not home anywhere deeper", () => {
    expect(isHomePath("/q7", "uk")).toBe(false);
    expect(isHomePath("/uk/q7", "uk")).toBe(false);
    expect(isHomePath("/ru/categories/fary-peredni", "ru")).toBe(false);
  });

  it("does not mistake a model slug that looks like a locale for home", () => {
    expect(isHomePath("/pl", "uk")).toBe(false);
  });
});
