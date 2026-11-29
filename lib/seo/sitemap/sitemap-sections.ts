import { categoryModelPaths, modelPaths, type CatalogPlacement } from "../catalog-paths";

export interface SitemapCategory {
  id: string;
  category_name: string;
  children?: SitemapCategory[];
}

export interface SitemapCatalog {
  categories: SitemapCategory[];
  products: (CatalogPlacement & { product_name: string })[];
}

/**
 * Окремий sitemap на кожен тип сторінок — Search Console показує індексацію по кожному файлу, тож видно,
 * чи потрапляють в індекс товари, а чи лише категорії. Новий тип — новий рядок тут.
 */
export const SITEMAP_SECTIONS = {
  // Лише моделі з товарами: порожні Google вважає низькоякісними дублями.
  pages: ({ categories, products }: SitemapCatalog) => [
    "/",
    ...categories.flatMap((category) => [category, ...(category.children ?? [])]).map((category) => `/categories/${category.category_name}`),
    ...modelPaths(products),
  ],
  "category-models": ({ categories, products }: SitemapCatalog) => categoryModelPaths(products, categories),
  products: ({ products }: SitemapCatalog) => products.map(({ product_name }) => `/product/${product_name}`),
} as const;

export type SitemapSection = keyof typeof SITEMAP_SECTIONS;

export const isSitemapSection = (name: string): name is SitemapSection => Object.hasOwn(SITEMAP_SECTIONS, name);
