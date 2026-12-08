import { describe, expect, it } from "vitest";
import { localeRobots } from "./locale-robots";

describe("localeRobots", () => {
  it("keeps the Ukrainian pages indexable", () => {
    expect(localeRobots("uk")).toEqual({});
  });

  it("keeps the Polish pages out of Google but lets it follow their links", () => {
    expect(localeRobots("pl")).toEqual({ robots: { index: false, follow: true } });
  });
});
