import { describe, expect, it } from "vitest";
import { hideSoldPageFromGoogle } from "./sold-page-indexing";

const NOW = new Date("2026-11-30T12:00:00Z");

describe("hideSoldPageFromGoogle", () => {
  it("keeps a part on sale in Google", () => {
    expect(hideSoldPageFromGoogle({ isArchived: false, archivedAt: null }, NOW)).toBe(false);
  });

  it("keeps a part sold within 60 days in Google — its page still ranks and leads to similar parts", () => {
    expect(hideSoldPageFromGoogle({ isArchived: true, archivedAt: "2026-11-29T12:00:00Z" }, NOW)).toBe(false);
    expect(hideSoldPageFromGoogle({ isArchived: true, archivedAt: "2026-10-01T12:00:00Z" }, NOW)).toBe(false);
  });

  it("hides it once the 60 days are over", () => {
    expect(hideSoldPageFromGoogle({ isArchived: true, archivedAt: "2026-09-30T11:00:00Z" }, NOW)).toBe(true);
  });

  it("hides a part sold before the date was recorded, as it was hidden until now", () => {
    expect(hideSoldPageFromGoogle({ isArchived: true, archivedAt: null }, NOW)).toBe(true);
    expect(hideSoldPageFromGoogle({ isArchived: true }, NOW)).toBe(true);
  });
});
