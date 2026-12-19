import { fetchCategoryProducts, fetchModelDetails } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";

const PAGE_SIZE = 52;

/**
 * The pair's parts and its model for the metadata and the page alike (one cached request each).
 * An unknown category or model is a real 404; a backend error throws, so ISR keeps the last good page
 * instead of caching an empty noindex one (19.12: seven hours of empty lists).
 */
export const loadCategoryModel = (categoryId: string, modelName: string, page: number) =>
  Promise.all([
    fetchCategoryProducts({ categorySlug: categoryId, modelSlug: modelName, page: String(page), pageSize: PAGE_SIZE }).catch(
      notFoundOn404,
    ),
    fetchModelDetails(modelName).catch(notFoundOn404),
  ]);
