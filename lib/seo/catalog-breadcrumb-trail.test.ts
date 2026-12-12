import { describe, expect, it } from "vitest";
import { catalogBreadcrumbTrail } from "./catalog-breadcrumb-trail";

const category = { label: "Бампери", slug: "bampera" };
const model = { label: "Audi Q8", slug: "q8-2018--2023" };

describe("catalogBreadcrumbTrail", () => {
  it("категорія × модель: категорія посиланням, модель — поточна", () => {
    expect(catalogBreadcrumbTrail({ category, model })).toEqual({
      trail: [
        { label: "Бампери", href: "/categories/bampera" },
        { label: "Audi Q8", href: null },
      ],
      currentPath: "/categories/bampera/q8-2018--2023",
    });
  });

  it("лише категорія", () => {
    expect(catalogBreadcrumbTrail({ category })).toEqual({
      trail: [{ label: "Бампери", href: null }],
      currentPath: "/categories/bampera",
    });
  });

  it("лише модель", () => {
    expect(catalogBreadcrumbTrail({ model })).toEqual({
      trail: [{ label: "Audi Q8", href: null }],
      currentPath: "/q8-2018--2023",
    });
  });

  it("покоління моделі веде через свій ряд", () => {
    const generation = { label: "Audi Q7 4M (2015–2019)", slug: "q7-4m-2015-2019" };

    expect(catalogBreadcrumbTrail({ model: generation, family: { label: "Audi Q7", slug: "q7" } })).toEqual({
      trail: [
        { label: "Audi Q7", href: "/q7" },
        { label: "Audi Q7 4M (2015–2019)", href: null },
      ],
      currentPath: "/q7-4m-2015-2019",
    });
  });
});
