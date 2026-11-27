import type { Metadata } from "next";
import { getCategoryByModel, getModelDetails } from "@/actions/get-data";
import { buildAlternates } from "@/lib/seo/alternates";
import { getCategoryModelSeo } from "./category-model-seo";

interface CategoryModelParams {
  locale: string;
  categoryId: string;
  modelName: string;
}

export async function categoryModelMetadata({ locale, categoryId, modelName }: CategoryModelParams): Promise<Metadata> {
  const [category, model] = await Promise.all([
    getCategoryByModel({ categoryId, modelName }),
    getModelDetails(modelName),
  ]);
  const alternates = buildAlternates(`/categories/${categoryId}/${modelName}`, locale);

  // Порожня пара чи невідома модель — тонка сторінка: не індексуємо, але посилання Google проходить.
  if (!category?.products?.length || !category?.category?.name || !model?.name) {
    return { alternates, robots: { index: false, follow: true } };
  }

  const seo = await getCategoryModelSeo({
    locale,
    categoryName: category.category.name,
    modelName: model.name,
    productCount: category.meta?.totalItem ?? category.products.length,
  });
  return { alternates, title: seo.title, description: seo.description };
}
