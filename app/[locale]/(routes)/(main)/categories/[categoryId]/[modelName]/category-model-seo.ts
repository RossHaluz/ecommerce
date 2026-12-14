import { getTranslations } from "next-intl/server";
import { localizedCategoryName } from "@/entities/category/model/category-names/localized-category-name";
import { brandedModelName } from "@/lib/seo/model-brand";
import { formatUah } from "@/lib/format/price";

interface CategoryModelSeoInput {
  locale: string;
  categorySlug: string;
  categoryName: string;
  modelName: string;
  productCount: number;
  /** Найменша ціна в наявності; без неї опис не згадує цін — багато пар цілком «договірні». */
  fromPriceUah?: number | null;
}

// «2 шт.» у сніпеті читається як «майже нічого немає» — такі сторінки в GSC мали 0 кліків на поз. 6–8.
const MIN_COUNT_IN_TITLE = 5;

/** Заголовок, H1 і опис під запит «деталь + модель» — одні й ті самі для метаданих і сторінки. */
export async function getCategoryModelSeo({ locale, categorySlug, categoryName, modelName, productCount, fromPriceUah }: CategoryModelSeoInput) {
  const t = await getTranslations({ locale, namespace: "seo" });
  const category = localizedCategoryName({ slug: categorySlug, name: categoryName, locale });
  const values = { category, model: brandedModelName(modelName) };
  const counted = { ...values, count: productCount };

  return {
    ...values,
    title: productCount >= MIN_COUNT_IN_TITLE ? t("categoryModelTitle", counted) : t("categoryModelTitleFew", values),
    h1: t("categoryModelH1", values),
    description: fromPriceUah
      ? t("categoryModelDescriptionFrom", { ...counted, price: formatUah(fromPriceUah) })
      : t("categoryModelDescription", counted),
  };
}
