import { describe, expect, it } from "vitest";
import { localeSwitchHref } from "./locale-switch-href";

describe("localeSwitchHref", () => {
  it("links Ukrainian at the root, never through the /uk/ redirect", () => {
    expect(localeSwitchHref("/categories/bampera/q7", "", "uk")).toBe("/categories/bampera/q7");
    expect(localeSwitchHref("/", "", "uk")).toBe("/");
  });

  it("prefixes the other languages", () => {
    expect(localeSwitchHref("/q7", "", "ru")).toBe("/ru/q7");
    expect(localeSwitchHref("/", "", "pl")).toBe("/pl");
  });

  it("keeps the query so the visitor stays on the same results", () => {
    expect(localeSwitchHref("/search", "q=fara", "ru")).toBe("/ru/search?q=fara");
    expect(localeSwitchHref("/search", "q=fara", "uk")).toBe("/search?q=fara");
  });
});
