import { productImageUrl } from "@/entities/product/model/product-image-url";
import { categoryModelPaths, modelPaths, type CatalogPlacement } from "../catalog-paths";

export interface SitemapCategory {
  id: string;
  category_name: string;
  children?: SitemapCategory[];
}

export interface SitemapCatalog {
  categories: SitemapCategory[];
  products: (CatalogPlacement & { product_name: string; images?: { url: string }[] })[];
}

/** Одна сторінка в sitemap: шлях і, для товару, його фото — так Google знаходить їх для Картинок. */
export interface SitemapEntry {
  path: string;
  images?: string[];
}

const pathsOnly = (paths: string[]): SitemapEntry[] => paths.map((path) => ({ path }));

/**
 * Окремий sitemap на кожен тип сторінок — Search Console показує індексацію по кожному файлу, тож видно,
 * чи потрапляють в індекс товари, а чи лише категорії. Новий тип — новий рядок тут.
 */
export const SITEMAP_SECTIONS = {
  // Лише моделі з товарами: порожні Google вважає низькоякісними дублями.
  pages: ({ categories, products }: SitemapCatalog) =>
    pathsOnly([
      "/",
      ...categories.flatMap((category) => [category, ...(category.children ?? [])]).map((category) => `/categories/${category.category_name}`),
      ...modelPaths(products),
    ]),
  "category-models": ({ categories, products }: SitemapCatalog) => pathsOnly(categoryModelPaths(products, categories)),
  products: ({ products }: SitemapCatalog) =>
    products.map(({ product_name, images }) => ({
      path: `/product/${product_name}`,
      images: (images ?? []).map((image) => productImageUrl(image.url)).filter((url): url is string => url !== null),
    })),
} satisfies Record<string, (catalog: SitemapCatalog) => SitemapEntry[]>;

export type SitemapSection = keyof typeof SITEMAP_SECTIONS;

export const isSitemapSection = (name: string): name is SitemapSection => Object.hasOwn(SITEMAP_SECTIONS, name);
