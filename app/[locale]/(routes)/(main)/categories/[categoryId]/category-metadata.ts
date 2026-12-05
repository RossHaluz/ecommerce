import type { Metadata } from "next";
import { buildAlternates } from "@/lib/seo/alternates";
import { fetchCategoryProducts } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { listPagePath } from "@/features/catalog/lib/list-page-path";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { forListPage } from "@/lib/seo/list-page-metadata";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { firstProductPreviewImage } from "@/entities/product/model/product-preview-image";
import { getCategorySeo } from "./category-seo";

interface CategoryMetadataParams {
  locale: string;
  categoryId: string;
  page?: number;
}

export async function categoryMetadata({ locale, categoryId, page = 1 }: CategoryMetadataParams): Promise<Metadata> {
  // 404 саме тут: метадані резолвляться до стрімінгу, а після loading.tsx статус уже 200.
  // Ті самі параметри, що й у сторінки: один запит у кеші даних на обидва виклики.
  const category = await fetchCategoryProducts({ categorySlug: categoryId, pageSize: "50", page }).catch(notFoundOn404);
  requirePageInRange(page, Number(category.meta?.totalPages ?? 1));
  const alternates = buildAlternates(listPagePath(`/categories/${categoryId}`, page), locale);

  if (!category.products?.length) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getCategorySeo({
    locale,
    categorySlug: categoryId,
    categoryName: category.category.name,
    productCount: category.meta?.totalItem ?? category.products.length,
  });
  const meta = await forListPage({ alternates, title: seo.title, description: seo.description }, locale, page);
  return withSocialPreview(meta, locale, firstProductPreviewImage(category.products));
}
