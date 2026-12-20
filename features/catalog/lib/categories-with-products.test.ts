import { describe, expect, it } from "vitest";
import type { Category } from "@/lib/types";
import { categoriesWithProducts } from "./categories-with-products";

const category = (slug: string, children?: Category[]): Category => ({ id: slug, name: slug, category_name: slug, parentId: null, children });

const tree = [
  category("optyka", [category("fary"), category("lihtari")]),
  category("kuzov", [category("bampera", [category("reshitky")]), category("kryla")]),
  category("akustyka"),
];

const shape = (categories: Category[]): unknown[] =>
  categories.map((c) => (c.children?.length ? { [c.category_name]: shape(c.children) } : c.category_name));

describe("categoriesWithProducts", () => {
  it("keeps only the branches the model has parts in", () => {
    expect(shape(categoriesWithProducts(tree, ["optyka", "fary", "kuzov", "bampera", "reshitky"]))).toEqual([
      { optyka: ["fary"] },
      { kuzov: [{ bampera: ["reshitky"] }] },
    ]);
  });

  it("keeps the parent of a subcategory with parts, with that subcategory only", () => {
    expect(shape(categoriesWithProducts(tree, ["kryla"]))).toEqual([{ kuzov: ["kryla"] }]);
  });

  it("keeps the current page's category even without parts, so the menu still shows where you are", () => {
    expect(shape(categoriesWithProducts(tree, ["fary"], "akustyka"))).toEqual([{ optyka: ["fary"] }, "akustyka"]);
  });

  it("without the model's categories shows the whole catalogue", () => {
    expect(categoriesWithProducts(tree, undefined, "akustyka")).toBe(tree);
  });
});
