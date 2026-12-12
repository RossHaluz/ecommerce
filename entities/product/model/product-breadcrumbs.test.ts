import { describe, expect, it } from "vitest";
import { buildProductBreadcrumbs } from "./product-breadcrumbs";

const bumpers = { category: { name: "Бампери", category_name: "bampera", parentId: "body" } };
const body = { category: { name: "Кузовні  частини", category_name: "kuzovni-chastyny", parentId: null } };
const q8 = { model: { name: "Q8 2018- 2023", modelName: "q8-2018--2023" } };

describe("buildProductBreadcrumbs", () => {
  it("батьківська категорія → підкатегорія → підкатегорія для моделі → товар", () => {
    expect(buildProductBreadcrumbs({ title: "Обвіс SQ8", categories: [bumpers, body], models: [q8] }, "uk")).toEqual([
      { label: "Кузовні частини", href: "/categories/kuzovni-chastyny" },
      { label: "Бампери", href: "/categories/bampera" },
      { label: "Audi Q8 (2018–2023)", href: "/categories/bampera/q8-2018--2023" },
      { label: "Обвіс SQ8", href: null },
    ]);
  });

  it("на польській сторінці категорії в шляху польською", () => {
    expect(buildProductBreadcrumbs({ title: "Obwód SQ8", categories: [bumpers, body], models: [] }, "pl").map((c) => c.label)).toEqual([
      "Części karoserii",
      "Zderzaki",
      "Obwód SQ8",
    ]);
  });

  it("ланка моделі іншої марки — без «Audi»", () => {
    const skoda = { model: { name: "SKODA OCTAVIA", modelName: "skoda-octavia" } };
    expect(buildProductBreadcrumbs({ title: "Бампер", categories: [bumpers], models: [skoda] }, "uk")[1]).toEqual({
      label: "SKODA OCTAVIA",
      href: "/categories/bampera/skoda-octavia",
    });
  });

  it("товар для кількох поколінь одного ряду веде на «підкатегорія × ряд»", () => {
    const lines = [{ name: "Q7", modelName: "q7", generations: [{ modelName: "q7-4m-2015-2019" }, { modelName: "q7-4m-2020-2024" }] }];
    const models = [
      { model: { name: "Q7 4M 2015-2019", modelName: "q7-4m-2015-2019" } },
      { model: { name: "Q7 4M 2020-2024", modelName: "q7-4m-2020-2024" } },
    ];

    expect(buildProductBreadcrumbs({ title: "Бампер", categories: [bumpers], models }, "uk", lines)[1]).toEqual({
      label: "Audi Q7",
      href: "/categories/bampera/q7",
    });
  });

  it("товар для одного покоління ряду теж веде на ряд — за нього змагаємося в пошуку", () => {
    const lines = [{ name: "Q8", modelName: "q8", generations: [{ modelName: "q8-2018--2023" }, { modelName: "q8-2024-" }] }];

    expect(buildProductBreadcrumbs({ title: "Обвіс", categories: [bumpers], models: [q8] }, "uk", lines)[1]).toEqual({
      label: "Audi Q8",
      href: "/categories/bampera/q8",
    });
  });

  it("без категорій і з кількома моделями лишається лише сам товар", () => {
    const q7 = { model: { name: "Q7 4M 2015-2019", modelName: "q7-4m-2015-2019" } };
    expect(buildProductBreadcrumbs({ title: "Салон", categories: [], models: [q8, q7] }, "uk")).toEqual([
      { label: "Салон", href: null },
    ]);
  });
});
