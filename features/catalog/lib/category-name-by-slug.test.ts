import { describe, expect, it } from "vitest";
import type { Category } from "@/lib/types";
import { categoryNameBySlug } from "./category-name-by-slug";

const category = (slug: string, name: string, children: Category[] = []) =>
  ({ id: slug, name, category_name: slug, children }) as unknown as Category;

describe("categoryNameBySlug", () => {
  it("gives the real name, not a transliteration of the address, at every level", () => {
    const names = categoryNameBySlug([
      category("kuzov", "Кузовні частини", [
        category("bamper-komplekt", "Бампера (комплектуючі)", [category("reshitky-v-bamper", "Решітки бампера")]),
      ]),
    ]);
    expect(names.get("kuzov")).toBe("Кузовні частини");
    expect(names.get("reshitky-v-bamper")).toBe("Решітки бампера");
  });

  it("knows nothing about a slug that is not a category, so the caller falls back", () => {
    expect(categoryNameBySlug([]).get("q7-4m-2015-2019")).toBeUndefined();
  });
});
