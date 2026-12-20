"use client";

import { useParams } from "next/navigation";
import { categoriesWithProducts } from "../lib/categories-with-products";
import { useModelCategories } from "../model-categories/model-categories-context";
import { useCategories } from "./use-categories";

/** The header menus' catalog: on a model's pages only the categories with its parts, the same as the side menu. */
export const useMenuCategories = () => {
  const { data: categories = [] } = useCategories();
  const { slugs } = useModelCategories();
  const params = useParams<{ categoryId?: string }>();
  return categoriesWithProducts(categories, slugs, params?.categoryId);
};
