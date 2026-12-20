import type { Category } from "@/lib/types";

/**
 * On a model's pages the menu offers only categories with that model's parts: a link to an empty pair is a dead end
 * for the buyer and a noindex page for Google. The current page's category stays, so the menu still shows where you are.
 */
export const categoriesWithProducts = (tree: Category[], withProducts: readonly string[] | undefined, current?: string): Category[] => {
  if (!withProducts) return tree;
  const keep = new Set(current ? [...withProducts, current] : withProducts);
  const prune = (categories: Category[]): Category[] =>
    categories.flatMap((category) => {
      const children = prune(category.children ?? []);
      return keep.has(category.category_name) || children.length ? [{ ...category, children }] : [];
    });
  return prune(tree);
};
