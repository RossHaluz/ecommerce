import { describe, expect, it } from "vitest";
import { localizedCategoryName } from "./category-name-pl";

describe("localizedCategoryName", () => {
  it("на польській сторінці дає польську назву, а не кирилицю з бази", () => {
    expect(localizedCategoryName({ slug: "fary-peredni", name: "Фари передні", locale: "pl" })).toBe("Reflektory przednie");
  });

  it("українська сторінка лишає назву з бази, прибравши зайві пробіли", () => {
    expect(localizedCategoryName({ slug: "fary-peredni", name: "Фари  передні\n", locale: "uk" })).toBe("Фари передні");
  });

  it("нова категорія без перекладу не ламає сторінку — показує назву з бази", () => {
    expect(localizedCategoryName({ slug: "nova-katehoriya", name: "Нова категорія", locale: "pl" })).toBe("Нова категорія");
  });
});
