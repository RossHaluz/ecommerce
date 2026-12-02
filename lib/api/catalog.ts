import { CACHE_TAGS, ENDPOINTS } from "./endpoints";
import { request, orNull, STORE_ID, type RequestOptions } from "./http";
import type { Category } from "@/lib/types";
import { pickListQuery, type ListQuery } from "./list-query";

export interface CategoryListParams {
  limit?: string;
}

export interface CategoryProductsParams extends ListQuery {
  categorySlug: string;
  page?: string | number;
  pageSize?: string | number;
  modelSlug?: string;
}

const CATALOG_TTL = 300;

export function fetchCategories(params: CategoryListParams = {}) {
  return request<Category[]>(ENDPOINTS.categories(STORE_ID), {
    params: { limit: params.limit },
    revalidate: CATALOG_TTL,
    tags: [CACHE_TAGS.catalog],
  });
}

export const getCategories = (limit?: string) =>
  orNull("categories", fetchCategories({ limit }));

export function fetchCategoryProducts(params: CategoryProductsParams) {
  const { categorySlug, page = 1, pageSize = 50, modelSlug } = params;
  const path = modelSlug
    ? ENDPOINTS.categoryByModel(STORE_ID, categorySlug, modelSlug)
    : ENDPOINTS.categoryDetails(STORE_ID, categorySlug);

  const options: RequestOptions = {
    params: { page, pageSize, ...pickListQuery(params) },
    revalidate: CATALOG_TTL,
    tags: [CACHE_TAGS.catalog, CACHE_TAGS.category(categorySlug)],
  };

  return request<any>(path, options);
}

export const getCategoryProducts = (params: CategoryProductsParams) =>
  orNull("categoryProducts", fetchCategoryProducts(params));
