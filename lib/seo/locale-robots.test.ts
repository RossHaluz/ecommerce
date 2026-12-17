import { describe, expect, it } from "vitest";
import { localeRobots } from "./locale-robots";

describe("localeRobots", () => {
  it("keeps the Ukrainian and Russian pages indexable", () => {
    expect(localeRobots("uk")).toEqual({});
    expect(localeRobots("ru")).toEqual({});
  });

  it("keeps the Polish pages out of Google but lets it follow their links", () => {
    expect(localeRobots("pl")).toEqual({ robots: { index: false, follow: true } });
  });
});
