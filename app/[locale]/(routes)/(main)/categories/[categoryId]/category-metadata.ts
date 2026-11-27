import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo/alternates";
import { fetchCategoryProducts } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { getCategorySeo } from "./category-seo";

export async function categoryMetadata({ locale, categoryId }: { locale: string; categoryId: string }): Promise<Metadata> {
  // 404 саме тут: метадані резолвляться до стрімінгу, а після loading.tsx статус уже 200.
  // Ті самі параметри, що й у сторінки: один запит у кеші даних на обидва виклики.
  const category = await fetchCategoryProducts({ categorySlug: categoryId, pageSize: "50" }).catch(notFoundOn404);
  const alternates = buildAlternates(`/categories/${categoryId}`, locale);

  if (!category.products?.length) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getCategorySeo({
    locale,
    categoryName: category.category.name,
    productCount: category.meta?.totalItem ?? category.products.length,
  });
  return { alternates, title: seo.title, description: seo.description };
}
