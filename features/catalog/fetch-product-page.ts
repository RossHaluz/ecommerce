import {
  getAllProducts,
  getCategoryByModel,
  getCategoryDetails,
  getProductsByModel,
  getSearchProducts,
} from "@/actions/get-data";
import type { Product } from "@/lib/types";
import type { SearchFacet } from "@/features/search/model/types";
import { toProductCard } from "@/entities/product/model/product-card";
import type { ProductListIdentity } from "@/lib/query-keys";
import { pickListQuery } from "@/lib/api/list-query";

export interface ProductPage {
  products: Product[];
  page: number;
  totalPages: number;
  /** Ознаки для чипів над списком («Ліва 26»), пораховані по всіх товарах, а не по сторінці. */
  facets?: SearchFacet[];
}

/** Те, що визначає ендпоінт списку — зрізи каталогу, а не довільні провайдери. */
export type ProductListSource = ProductListIdentity;

/** Відповідь API списку → сторінка з легкими картками (і для SSR, і для «Показати ще»). */
export const toProductPage = (data: any, fallbackPage = 1): ProductPage => ({
  products: (data?.products ?? []).map(toProductCard),
  page: Number(data?.meta?.page ?? fallbackPage),
  totalPages: Number(data?.meta?.totalPages ?? fallbackPage),
  facets: data?.facets ?? [],
});

function fetchListData({ categoryId, modelId, searchParams }: ProductListSource, page: number) {
  const { searchValue } = searchParams;
  const common = { ...pickListQuery(searchParams), page: String(page) };

  if (categoryId && modelId) return getCategoryByModel({ ...common, categoryId, modelName: modelId, pageSize: "50" });
  if (categoryId) return getCategoryDetails({ ...common, categoryId, pageSize: "50" });
  if (modelId) return getProductsByModel({ ...common, modelName: modelId, searchValue, pageSize: 52 });
  if (searchValue) return getSearchProducts({ ...common, searchValue });
  return getAllProducts({ ...common, pageSize: 52 });
}

/** Одна сторінка списку для будь-якого зрізу каталогу. Кидає, якщо список не вдалося отримати. */
export async function fetchProductPage(source: ProductListSource, page: number): Promise<ProductPage> {
  const data = await fetchListData(source, page);
  // Server Actions ковтають помилку бекенду (orNull) і віддають null — це збій, а не порожній список.
  if (data == null) throw new Error("Product list is unavailable");
  return toProductPage(data, page);
}
