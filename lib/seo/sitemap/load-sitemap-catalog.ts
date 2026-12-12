import { getAllProducts, getCategories } from "@/actions/get-data";
import { fetchModelFamilies } from "@/lib/api";
import type { SitemapCatalog } from "./sitemap-sections";

/**
 * Каталог для sitemap. Помилка, а не порожній список: Next перебудовує sitemap у фоні й при помилці лишає
 * попередню версію, а порожній чи обрізаний файл сказав би Google, що сторінок більше немає.
 */
export async function loadSitemapCatalog(): Promise<SitemapCatalog> {
  // fetchModelFamilies кидає помилку сам — та сама причина, що й вище: краще стара версія, ніж файл без рядів.
  const [categories, data, modelLines] = await Promise.all([getCategories(), getAllProducts({ pageSize: 10000 }), fetchModelFamilies()]);
  if (!categories?.length || !data?.products?.length) {
    throw new Error("sitemap: каталог не завантажився");
  }
  return { categories, products: data.products, modelLines };
}
