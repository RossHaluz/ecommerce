import { describe, expect, it } from "vitest";
import type { Category } from "@/lib/types";
import { activeCategory, chipsBranch } from "./active-category";

const category = (slug: string, children: Category[] = []) => ({ id: slug, name: slug, category_name: slug, children }) as unknown as Category;
const tree = [
  category("optyka", [category("fary-peredni"), category("fonari-zadni")]),
  category("kuzov", [category("bampera"), category("bamper-komplekt", [category("reshitky-radiatora"), category("reshitky-v-bamper")])]),
  category("dvygun"),
];
const slugOf = (item?: Category) => item?.category_name;

describe("activeCategory", () => {
  it("finds a top-level category", () => {
    expect(activeCategory(tree, "dvygun").root?.category_name).toBe("dvygun");
  });

  it("for a subcategory returns it with its parent to expand", () => {
    const { root, child } = activeCategory(tree, "fonari-zadni");
    expect(root?.category_name).toBe("optyka");
    expect(child?.category_name).toBe("fonari-zadni");
  });

  it("for a third-level category returns the whole chain to expand", () => {
    const { root, child, grandchild } = activeCategory(tree, "reshitky-radiatora");
    expect([slugOf(root), slugOf(child), slugOf(grandchild)]).toEqual(["kuzov", "bamper-komplekt", "reshitky-radiatora"]);
  });

  it("nothing is active outside a category page or for an unknown slug", () => {
    expect(activeCategory(tree, undefined)).toEqual({});
    expect(activeCategory(tree, "nope")).toEqual({});
  });
});

describe("chipsBranch", () => {
  const chips = (slug?: string) => {
    const { branch, current } = chipsBranch(activeCategory(tree, slug));
    return [slugOf(branch), slugOf(current)];
  };

  it("on a subcategory with its own subcategories shows those, «all in» active", () => {
    expect(chips("bamper-komplekt")).toEqual(["bamper-komplekt", undefined]);
  });

  it("on a third-level category shows its siblings with it active", () => {
    expect(chips("reshitky-v-bamper")).toEqual(["bamper-komplekt", "reshitky-v-bamper"]);
  });

  it("on a plain subcategory shows its siblings, as before", () => {
    expect(chips("fonari-zadni")).toEqual(["optyka", "fonari-zadni"]);
    expect(chips("optyka")).toEqual(["optyka", undefined]);
  });

  it("outside a branch shows the whole catalogue", () => {
    expect(chips("dvygun")).toEqual([undefined, "dvygun"]);
    expect(chips(undefined)).toEqual([undefined, undefined]);
  });
});
