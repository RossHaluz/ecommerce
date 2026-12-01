import type { Metadata } from "next";
import { getProductsByModel } from "@/actions/get-data";
import { buildAlternates } from "@/lib/seo/alternates";
import { fetchModelDetails } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { listPagePath } from "@/features/catalog/lib/list-page-path";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { forListPage } from "@/lib/seo/list-page-metadata";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { firstProductPreviewImage } from "@/entities/product/model/product-preview-image";
import { getModelSeo } from "./model-seo";

interface ModelMetadataParams {
  locale: string;
  modelName: string;
  page?: number;
}

export async function modelMetadata({ locale, modelName, page = 1 }: ModelMetadataParams): Promise<Metadata> {
  const [model, products] = await Promise.all([
    // Невідома адреса (/about-us) — справжня 404. Саме тут, а не в сторінці:
    // метадані резолвляться до стрімінгу, а після loading.tsx статус уже 200.
    fetchModelDetails(modelName).catch(notFoundOn404),
    getProductsByModel({ pageSize: 52, modelName, page: String(page) }),
  ]);
  requirePageInRange(page, Number(products?.meta?.totalPages ?? 1));
  const alternates = buildAlternates(listPagePath(`/${modelName}`, page), locale);

  // Модель без товарів — тонка сторінка: не індексуємо, але посилання Google проходить.
  if (!products?.products?.length) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getModelSeo({
    locale,
    modelName: model.name,
    productCount: products.meta?.totalProducts ?? products.products.length,
  });
  const meta = await forListPage({ alternates, title: seo.title, description: seo.description }, locale, page);
  return withSocialPreview(meta, locale, firstProductPreviewImage(products.products));
}
