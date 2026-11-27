import type { Metadata } from "next";
import { getProductsByModel } from "@/actions/get-data";
import { buildAlternates } from "@/lib/seo/alternates";
import { fetchModelDetails } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { getModelSeo } from "./model-seo";

export async function modelMetadata({ locale, modelName }: { locale: string; modelName: string }): Promise<Metadata> {
  const [model, products] = await Promise.all([
    // Невідома адреса (/about-us) — справжня 404. Саме тут, а не в сторінці:
    // метадані резолвляться до стрімінгу, а після loading.tsx статус уже 200.
    fetchModelDetails(modelName).catch(notFoundOn404),
    getProductsByModel({ pageSize: 52, modelName }),
  ]);
  const alternates = buildAlternates(`/${modelName}`, locale);

  // Модель без товарів — тонка сторінка: не індексуємо, але посилання Google проходить.
  if (!products?.products?.length) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getModelSeo({
    locale,
    modelName: model.name,
    productCount: products.meta?.totalProducts ?? products.products.length,
  });
  return { alternates, title: seo.title, description: seo.description };
}
