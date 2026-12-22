import type { CatalogScope } from "../hooks/use-product-list";

export type CatalogPageType = "search" | "category_model" | "category" | "model" | "home";

/** Тип списку для подій аналітики. Пошук у межах моделі (/search/q7-4m?searchValue=…) — це пошук, а не сторінка моделі. */
export function catalogPageType({ categoryId, modelId }: CatalogScope, searchValue?: string): CatalogPageType {
  if (searchValue) return "search";
  if (categoryId && modelId) return "category_model";
  if (categoryId) return "category";
  if (modelId) return "model";
  return "home";
}
