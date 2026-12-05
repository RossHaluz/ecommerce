import { describe, expect, it } from "vitest";
import latinToCyrillic from "@/utils/transliterate";
import { buildBreadcrumbTrail } from "./build-breadcrumb-trail";

describe("buildBreadcrumbTrail", () => {
  it("keeps /categories/ in the href even though the segment is hidden", () => {
    expect(buildBreadcrumbTrail({ path: "/categories/optyka/audi-q7" })).toEqual([
      { label: "Оптика", href: "/categories/optyka" },
      { label: latinToCyrillic("audi-q7"), href: null },
    ]);
  });

  it("never shows the locale as a crumb but keeps it in links", () => {
    const trail = buildBreadcrumbTrail({ path: "/pl/categories/optyka/audi-q7", locale: "pl" });
    expect(trail.map((c) => c.label)).not.toContain(latinToCyrillic("pl"));
    expect(trail[0].href).toBe("/pl/categories/optyka");
  });

  it("shows the search query instead of the word 'search'", () => {
    expect(buildBreadcrumbTrail({ path: "/pl/search", locale: "pl", searchValue: "фара" })).toEqual([
      { label: "фара", href: null },
    ]);
    expect(buildBreadcrumbTrail({ path: "/search/audi-q7", searchValue: "фара" })).toEqual([
      { label: "фара", href: null },
    ]);
  });

  describe("on page 2+ of a list", () => {
    const pageLabel = (page: number) => `Сторінка ${page}`;

    it("links the list to its first page and ends on the page number, never «Паге › 2»", () => {
      expect(buildBreadcrumbTrail({ path: "/categories/optyka/audi-q7/page/3", pageLabel })).toEqual([
        { label: "Оптика", href: "/categories/optyka" },
        { label: latinToCyrillic("audi-q7"), href: "/categories/optyka/audi-q7" },
        { label: "Сторінка 3", href: null },
      ]);
    });

    it("shows only the page number on the home list, with the locale kept out", () => {
      expect(buildBreadcrumbTrail({ path: "/page/2", pageLabel })).toEqual([{ label: "Сторінка 2", href: null }]);
      expect(buildBreadcrumbTrail({ path: "/pl/page/2", locale: "pl", pageLabel })).toEqual([{ label: "Сторінка 2", href: null }]);
    });

    it("drops the page segments even without a label", () => {
      expect(buildBreadcrumbTrail({ path: "/q7-4m/page/2" })).toEqual([{ label: latinToCyrillic("q7-4m"), href: null }]);
    });
  });

  it("uses a known segment name and transliterates the rest", () => {
    const segmentLabel = (segment: string) => (segment === "fary-peredni" ? "Reflektory przednie" : undefined);
    expect(buildBreadcrumbTrail({ path: "/pl/categories/fary-peredni/q7-4m", locale: "pl", segmentLabel })).toEqual([
      { label: "Reflektory przednie", href: "/pl/categories/fary-peredni" },
      { label: latinToCyrillic("q7-4m"), href: null },
    ]);
  });

  it("returns nothing for the home page", () => {
    expect(buildBreadcrumbTrail({ path: "/" })).toEqual([]);
    expect(buildBreadcrumbTrail({ path: "/pl", locale: "pl" })).toEqual([]);
  });
});
