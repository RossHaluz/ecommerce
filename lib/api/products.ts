import { CACHE_TAGS, ENDPOINTS } from "./endpoints";
import { request, orNull, STORE_ID } from "./http";
import type { Meta, Product } from "@/lib/types";
import type { RelatedCategory } from "@/components/seo/related-category-links";
import type { SearchFacet } from "@/features/search/model/types";
import type { ListQuery } from "./list-query";

export interface ProductsResponse {
  products: Product[];
  meta: Meta;
  /** Лише у відповіді по моделі: категорії з її товарами. */
  related?: { categories: RelatedCategory[] };
  /** Лише в пошуку: ознаки для чипів «Уточніть», пораховані по всіх знайдених. */
  facets?: SearchFacet[];
  /** Лише в пошуку, коли за всіма словами нуль: слова, без яких знайдено список. */
  relaxedWithout?: string[];
}

export interface ProductListParams extends ListQuery {
  page?: string | number;
  pageSize?: string | number;
  searchValue?: string;
  modelId?: string;
}

const CATALOG_TTL = 300;
const DEFAULT_PAGE_SIZE = 52;

export function fetchProducts(params: ProductListParams = {}) {
  return request<ProductsResponse>(ENDPOINTS.products(STORE_ID), {
    params: { ...params, pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE },
    revalidate: CATALOG_TTL,
    tags: [CACHE_TAGS.catalog],
  });
}

export const getProducts = (params: ProductListParams = {}) =>
  orNull("products", fetchProducts(params));

const FULL_CATALOG_PAGE_SIZE = 10000;
// ~18 MB that the one CPU builds in 5.5–8.4 s (24.12): the 8 s page cut turned sitemaps into 500s.
const FULL_CATALOG_TIMEOUT_MS = 60_000;
// Must match `revalidate = 3600` of the sitemap and feed routes: a lower fetch TTL drags the whole route
// down to it, and Next does not data-cache a body over 2 MB, so every regeneration rebuilt the 18 MB and
// stalled the API for all other pages (63 builds on 23.12, page 500s on 24.12).
const FULL_CATALOG_TTL = 3600;

/** Усі товари однією сторінкою — для sitemap і фіда Merchant. */
export const getFullCatalog = () =>
  orNull(
    "full catalog",
    request<ProductsResponse>(ENDPOINTS.products(STORE_ID), {
      params: { pageSize: FULL_CATALOG_PAGE_SIZE },
      revalidate: FULL_CATALOG_TTL,
      tags: [CACHE_TAGS.catalog],
      timeoutMs: FULL_CATALOG_TIMEOUT_MS,
    }),
  );

/**
 * Товари, сумісні з конкретною моделлю Audi.
 *
 * `pageSize` тут тепер справді враховується. Раніше функція приймала параметр
 * і молча хардкодила 52 — виклик з іншим значенням тихо не працював.
 */
export function fetchProductsByModel(
  modelSlug: string,
  params: ProductListParams = {}
) {
  return request<ProductsResponse>(
    ENDPOINTS.productsByModel(STORE_ID, modelSlug),
    {
      params: { ...params, pageSize: params.pageSize ?? DEFAULT_PAGE_SIZE },
      revalidate: CATALOG_TTL,
      tags: [CACHE_TAGS.catalog, CACHE_TAGS.models],
    }
  );
}

export const getProductsByModel = (
  modelSlug: string,
  params: ProductListParams = {}
) => orNull("productsByModel", fetchProductsByModel(modelSlug, params));

/** Кидає `ApiError`: сторінка товару відрізняє «немає» (404) від «бекенд лежить» (помилка). */
export function fetchProductDetails(productSlug: string) {
  return request<any>(ENDPOINTS.productDetails(STORE_ID, productSlug), {
    revalidate: CATALOG_TTL,
    tags: [CACHE_TAGS.product(productSlug)],
  });
}

/** The current address of the product with this article, or null when none or several have it. */
export async function findProductSlugByArticle(article: string): Promise<string | null> {
  const found = await orNull(
    "productSlugByArticle",
    request<{ product_name: string }>(ENDPOINTS.productSlugByArticle(STORE_ID, article), { revalidate: CATALOG_TTL }),
  );
  return found?.product_name ?? null;
}

export interface ProductTwins {
  /** Сторінка, що представляє всю групу однакових деталей; null — жодної в наявності. */
  lead: string | null;
  twins: Product[];
}

/** Допоміжний блок: без відповіді сторінка просто лишається без нього. */
export const getProductTwins = (productSlug: string) =>
  orNull(
    "productTwins",
    request<ProductTwins>(ENDPOINTS.productTwins(STORE_ID, productSlug), {
      revalidate: CATALOG_TTL,
      tags: [CACHE_TAGS.product(productSlug)],
    })
  );

/** Допоміжний блок: порожній список кращий за зламану сторінку товару. */
export const getSimilarProducts = (productSlug: string) =>
  orNull(
    "similarProducts",
    request<any>(ENDPOINTS.similarProducts(STORE_ID, productSlug), {
      revalidate: CATALOG_TTL,
      tags: [CACHE_TAGS.product(productSlug)],
    })
  );
