import { getTranslations } from "next-intl/server";
import { localizedCategoryName } from "@/entities/category/model/category-names/localized-category-name";

interface CategorySeoInput {
  locale: string;
  categorySlug: string;
  categoryName: string;
  productCount: number;
}

/** Заголовок, H1 і опис під запит «деталь + Audi» — одні для метаданих і сторінки. */
export async function getCategorySeo({ locale, categorySlug, categoryName, productCount }: CategorySeoInput) {
  const t = await getTranslations({ locale, namespace: "seo" });
  const category = localizedCategoryName({ slug: categorySlug, name: categoryName, locale });

  return {
    category,
    title: t("categoryTitle", { category }),
    h1: t("categoryH1", { category }),
    description: t("categoryDescription", { category, count: productCount }),
  };
}
