import { flattenCategories } from "@/lib/seo/catalog-paths";
import type { Category } from "@/lib/types";

/** Назва категорії за її адресою на будь-якій глибині дерева — для крихт, що знають лише шлях. */
export const categoryNameBySlug = (categories: readonly Category[]): Map<string, string> =>
  new Map(flattenCategories(categories).map((category) => [category.category_name, category.name]));
