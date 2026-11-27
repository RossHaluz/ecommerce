import NotFoundItems from "@/components/not-found-items";
import { getCategoryByModel, getModelDetails } from "@/actions/get-data";
import MainSection from "@/components/main-section";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RelatedLinks } from "@/components/seo/related-links";
import { getCategoryModelSeo } from "./category-model-seo";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";

const Products = dynamic(() => import("@/app/[locale]/(routes)/_components/products"), {
  ssr: true,
});

interface CategoryModelListingProps {
  locale: string;
  categoryId: string;
  modelName: string;
}

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const CategoryModelListing = async ({ locale, categoryId, modelName }: CategoryModelListingProps) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [category, model, t] = await Promise.all([
    getCategoryByModel({ categoryId, modelName }),
    getModelDetails(modelName),
    getTranslations(),
  ]);

  const first = toProductPage(category);
  const productCount = category?.meta?.totalItem ?? first.products.length;
  const seo =
    category?.category?.name && model?.name
      ? await getCategoryModelSeo({
          locale,
          categoryName: category.category.name,
          modelName: model.name,
          productCount,
        })
      : null;
  // Порожня пара не індексується — FAQ там нікому не потрібен.
  const faq = seo && first.products.length ? await getCatalogFaq({ locale, subject: seo.h1, count: productCount }) : null;

  return (
    <MainSection title={seo?.h1 ?? t("common.allPartsTitle")}>
      {first.products.length ? (
        <Products
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          modelId={modelName}
          categoryId={categoryId}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      {seo && category?.related && (
        <RelatedLinks
          related={category.related}
          categorySlug={categoryId}
          modelSlug={modelName}
          categoriesTitle={t("seo.relatedCategoriesTitle", { model: seo.model })}
          modelsTitle={t("seo.relatedModelsTitle", { category: seo.category })}
        />
      )}
      {faq && <FaqSection title={t("seo.faqTitle")} items={faq} />}
    </MainSection>
  );
};
