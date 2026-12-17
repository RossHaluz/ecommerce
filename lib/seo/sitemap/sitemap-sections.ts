import { productImageUrl } from "@/entities/product/model/product-image-url";
import { INFO_LINKS } from "@/lib/navigation/info-links";
import type { Locale } from "@/i18n/locales";
import { localizedPath } from "../alternates";
import { categoryModelPaths, flattenCategories, modelPaths, type CatalogPlacement } from "../catalog-paths";
import type { ModelLineSlugs } from "@/lib/types";
import { placeInModelLines } from "../place-in-model-lines";

export interface SitemapCategory {
  id: string;
  category_name: string;
  children?: SitemapCategory[];
}

export interface SitemapCatalog {
  categories: SitemapCategory[];
  products: (CatalogPlacement & { product_name: string; updatedAt?: string; images?: { url: string }[] })[];
  modelLines: ModelLineSlugs[];
}

/** Одна сторінка в sitemap: шлях і, для товару, дата зміни й фото — так Google знаходить їх для Картинок. */
export interface SitemapEntry {
  path: string;
  lastmod?: string;
  images?: string[];
}

// Лише дата: точний час зайвий, а невалідне значення Google відкидає разом з усім файлом.
const lastmodOf = (updatedAt?: string) => (updatedAt && /^\d{4}-\d{2}-\d{2}/.test(updatedAt) ? updatedAt.slice(0, 10) : undefined);

const pathsOnly = (paths: string[]): SitemapEntry[] => paths.map((path) => ({ path }));

const inLocale = (entries: SitemapEntry[], locale: Locale) => entries.map((entry) => ({ ...entry, path: localizedPath(entry.path, locale) }));

// Лише моделі з товарами: порожні Google вважає низькоякісними дублями.
const pages = ({ categories, products, modelLines }: SitemapCatalog) =>
  pathsOnly([
    "/",
    ...INFO_LINKS.map(({ href }) => href),
    ...flattenCategories(categories).map((category) => `/categories/${category.category_name}`),
    ...modelPaths(placeInModelLines(products, modelLines)),
  ]);

const categoryModels = ({ categories, products, modelLines }: SitemapCatalog) =>
  pathsOnly(categoryModelPaths(placeInModelLines(products, modelLines), categories));

/**
 * Окремий sitemap на кожен тип сторінок — Search Console показує індексацію по кожному файлу, тож видно,
 * чи потрапляють в індекс товари, а чи лише категорії. Новий тип — новий рядок тут.
 * Товарів у /ru немає: їхній canonical — українська сторінка (ukrainianOriginalAlternates).
 */
export const SITEMAP_SECTIONS = {
  pages,
  "category-models": categoryModels,
  "ru-pages": (catalog: SitemapCatalog) => inLocale(pages(catalog), "ru"),
  "ru-category-models": (catalog: SitemapCatalog) => inLocale(categoryModels(catalog), "ru"),
  products: ({ products }: SitemapCatalog) =>
    products.map(({ product_name, updatedAt, images }) => ({
      path: `/product/${product_name}`,
      lastmod: lastmodOf(updatedAt),
      images: (images ?? []).map((image) => productImageUrl(image.url)).filter((url): url is string => url !== null),
    })),
} satisfies Record<string, (catalog: SitemapCatalog) => SitemapEntry[]>;

export type SitemapSection = keyof typeof SITEMAP_SECTIONS;

export const isSitemapSection = (name: string): name is SitemapSection => Object.hasOwn(SITEMAP_SECTIONS, name);
