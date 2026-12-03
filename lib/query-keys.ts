import { LIST_QUERY_KEYS, type ListQuery } from "@/lib/api/list-query";

export interface ProductListIdentity {
  categoryId?: string;
  modelId?: string;
  searchParams: ListQuery & { searchValue?: string };
}

export const queryKeys = {
  // Кожен фільтр — у ключі: інакше новий фільтр показував би закешований список без нього.
  productList: ({ categoryId, modelId, searchParams }: ProductListIdentity) =>
    [
      "products",
      categoryId ?? null,
      modelId ?? null,
      ...LIST_QUERY_KEYS.map((key) => searchParams[key] ?? null),
      searchParams.searchValue ?? null,
    ] as const,
  categories: () => ["categories"] as const,
  currentUser: () => ["current-user"] as const,
  models: () => ["models"] as const,
  cartSuggestions: (modelName: string) => ["cart-suggestions", modelName] as const,
  cartSimilar: (productSlug: string) => ["cart-similar", productSlug] as const,
  favoriteProducts: (slugs: string[]) => ["favorite-products", ...slugs] as const,
  searchSuggest: (query: string, modelSlug: string | null) => ["search-suggest", query, modelSlug] as const,
} as const;
