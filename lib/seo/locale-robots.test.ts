import { describe, expect, it } from "vitest";
import { PRODUCT_INDEXED_LOCALES } from "@/i18n/locales";
import { localeRobots } from "./locale-robots";

describe("localeRobots", () => {
  it("keeps the Ukrainian and Russian pages indexable", () => {
    expect(localeRobots("uk")).toEqual({});
    expect(localeRobots("ru")).toEqual({});
  });

  it("keeps the Polish pages out of Google but lets it follow their links", () => {
    expect(localeRobots("pl")).toEqual({ robots: { index: false, follow: true } });
  });

  it("product pages: only the Ukrainian one is indexed, the Russian copy is followed but not indexed", () => {
    expect(localeRobots("uk", PRODUCT_INDEXED_LOCALES)).toEqual({});
    expect(localeRobots("ru", PRODUCT_INDEXED_LOCALES)).toEqual({ robots: { index: false, follow: true } });
  });
});
