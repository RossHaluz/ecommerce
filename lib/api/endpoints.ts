export const ENDPOINTS = {
  categories: (storeId: string) => `/category/${storeId}`,
  categoryDetails: (storeId: string, categorySlug: string) =>
    `/category/${storeId}/${categorySlug}`,
  categoryByModel: (storeId: string, categorySlug: string, modelSlug: string) =>
    `/category/${storeId}/${categorySlug}/${modelSlug}`,

  products: (storeId: string) => `/product/${storeId}`,
  productDetails: (storeId: string, productSlug: string) =>
    `/product/${storeId}/${productSlug}`,
  similarProducts: (storeId: string, productSlug: string) =>
    `/product/${storeId}/${productSlug}/similar-products`,
  productTwins: (storeId: string, productSlug: string) =>
    `/product/${storeId}/${productSlug}/twins`,
  productSlugByArticle: (storeId: string, article: string) =>
    `/product/${storeId}/by-article/${article}`,
  productsByModel: (storeId: string, modelSlug: string) =>
    `/product/${storeId}/model/${modelSlug}`,

  models: (storeId: string) => `/model/${storeId}`,
  modelFamilies: (storeId: string) => `/model/${storeId}/families`,
  modelDetails: (storeId: string, modelSlug: string) =>
    `/model/${storeId}/${modelSlug}`,

  createOrder: (storeId: string) => `/order/${storeId}/create`,

  search: () => `/search`,
  searchSuggest: (storeId: string) => `/search/suggest/${storeId}`,

  currentUser: () => `/auth/current`,
  favorite: (storeId: string, productId: string) => `/favorites/${storeId}/${productId}`,
  mergeFavorites: (storeId: string) => `/favorites/${storeId}/merge`,
  updateUser: () => `/auth/update`,
  accountOverview: (storeId: string) => `/me/${storeId}/overview`,
  accountOrders: (storeId: string) => `/me/${storeId}/orders`,
  accountOrder: (storeId: string, number: string) => `/me/${storeId}/orders/${number}`,
} as const;

export const CACHE_TAGS = {
  catalog: "catalog",
  category: (slug: string) => `category:${slug}`,
  product: (slug: string) => `product:${slug}`,
  models: "models",
} as const;
