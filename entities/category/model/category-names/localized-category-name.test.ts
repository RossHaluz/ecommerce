import { describe, expect, it } from "vitest";
import { localizeCategoryTree, localizedCategoryName } from "./localized-category-name";

describe("localizedCategoryName", () => {
  it("на польській сторінці дає польську назву, а не кирилицю з бази", () => {
    expect(localizedCategoryName({ slug: "fary-peredni", name: "Фари передні", locale: "pl" })).toBe("Reflektory przednie");
  });

  it("на російській сторінці дає російську назву — під запити «фары ауди»", () => {
    expect(localizedCategoryName({ slug: "fary-peredni", name: "Фари передні", locale: "ru" })).toBe("Фары передние");
  });

  it("українська сторінка лишає назву з бази, прибравши зайві пробіли", () => {
    expect(localizedCategoryName({ slug: "fary-peredni", name: "Фари  передні\n", locale: "uk" })).toBe("Фари передні");
  });

  it("нова категорія без перекладу не ламає сторінку — показує назву з бази", () => {
    expect(localizedCategoryName({ slug: "nova-katehoriya", name: "Нова категорія", locale: "pl" })).toBe("Нова категорія");
  });
});

describe("localizeCategoryTree", () => {
  const tree = [
    { id: "o", name: "Оптика", category_name: "optyka", children: [{ id: "h", name: "Фари передні", category_name: "fary-peredni" }] },
  ];

  it("перекладає і розділ, і підкатегорії, не гублячи інших полів", () => {
    expect(localizeCategoryTree(tree, "pl")).toEqual([
      { id: "o", name: "Oświetlenie", category_name: "optyka", children: [{ id: "h", name: "Reflektory przednie", category_name: "fary-peredni" }] },
    ]);
  });

  it("не змінює дерево, яке прийшло з кешу запитів", () => {
    localizeCategoryTree(tree, "pl");
    expect(tree[0].name).toBe("Оптика");
  });
});
