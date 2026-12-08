import type { Metadata } from "next";
import { getCategoryByModel, getModelDetails } from "@/actions/get-data";
import { buildAlternates } from "@/lib/seo/alternates";
import { listPagePath } from "@/features/catalog/lib/list-page-path";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { forListPage } from "@/lib/seo/list-page-metadata";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { firstProductPreviewImage } from "@/entities/product/model/product-preview-image";
import { fetchShopRate } from "@/lib/api/exchange-rate";
import { lowestPriceUah } from "@/entities/product/model/lowest-price-uah";
import { getCategoryModelSeo } from "./category-model-seo";

interface CategoryModelParams {
  locale: string;
  categoryId: string;
  modelName: string;
  page?: number;
}

export async function categoryModelMetadata({ locale, categoryId, modelName, page = 1 }: CategoryModelParams): Promise<Metadata> {
  const [category, model, shopRate] = await Promise.all([
    getCategoryByModel({ categoryId, modelName, page: String(page) }),
    getModelDetails(modelName),
    fetchShopRate(),
  ]);
  requirePageInRange(page, Number(category?.meta?.totalPages ?? 1));
  const alternates = buildAlternates(listPagePath(`/categories/${categoryId}/${modelName}`, page), locale);

  // Порожня пара чи невідома модель — тонка сторінка: не індексуємо, але посилання Google проходить.
  if (!category?.products?.length || !category?.category?.name || !model?.name) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getCategoryModelSeo({
    locale,
    categorySlug: categoryId,
    categoryName: category.category.name,
    modelName: model.name,
    productCount: category.meta?.totalItem ?? category.products.length,
    fromPriceUah: lowestPriceUah(category.products, shopRate?.usdToUah),
  });
  const meta = await forListPage({ alternates, title: seo.title, description: seo.description }, locale, page);
  return withSocialPreview(meta, locale, firstProductPreviewImage(category.products));
}
