import NotFoundItems from "@/components/not-found-items";
import { getModelFamilies } from "@/lib/api";
import { withModelLinesFirst } from "@/lib/seo/covering-model-lines";
import { SeoText } from "@/components/seo/seo-text";
import { categoryModelSeoText } from "@/lib/seo/model-texts/category-model-seo-text";
import MainSection from "@/components/main-section";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { RelatedLinks } from "@/components/seo/related-links";
import type { RelatedCategory } from "@/components/seo/related-category-links";
import { getCategoryModelSeo } from "./category-model-seo";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { CatalogBreadcrumbJsonLd } from "@/components/seo/catalog-breadcrumb-json-ld";
import { loadCategoryModel } from "./load-category-model";

const Products = dynamic(() => import("@/app/[locale]/(routes)/_components/products"), {
  ssr: true,
});

interface CategoryModelListingProps {
  locale: string;
  categoryId: string;
  modelName: string;
  page?: number;
}

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const CategoryModelListing = async ({ locale, categoryId, modelName, page = 1 }: CategoryModelListingProps) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [[category, model], t, modelLines] = await Promise.all([
    loadCategoryModel(categoryId, modelName, page),
    getTranslations(),
    getModelFamilies(),
  ]);

  const first = toProductPage(category, page);
  requirePageInRange(page, first.totalPages);
  const productCount = category.meta?.totalItem ?? first.products.length;
  const seo = await getCategoryModelSeo({
    locale,
    categorySlug: categoryId,
    categoryName: category.category.name,
    modelName: model.name,
    productCount,
  });
  // Порожня пара не індексується — FAQ там нікому не потрібен; на сторінках 2+ він був би дублем.
  const faq = page === 1 && first.products.length ? await getCatalogFaq({ locale, subject: seo.h1, count: productCount }) : null;
  const aboutText = page === 1 ? categoryModelSeoText(locale, categoryId, modelName) : undefined;

  return (
    // related.categories leaves out this page's category; the menu keeps it as the current one.
    <MainSection
      title={seo.h1}
      page={page}
      modelCategories={category.related?.categories.map(({ category_name }: RelatedCategory) => category_name)}
    >
      <CatalogBreadcrumbJsonLd
        locale={locale}
        category={{ label: seo.category, slug: categoryId }}
        model={{ label: seo.model, slug: modelName }}
      />
      {first.products.length ? (
        <Products
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          facets={first.facets}
          renderedFor={{ page }}
          modelId={modelName}
          categoryId={categoryId}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      {category.related && (
        <RelatedLinks
          related={{ ...category.related, models: withModelLinesFirst(category.related.models, modelLines) }}
          categorySlug={categoryId}
          modelSlug={modelName}
          categoriesTitle={t("seo.relatedCategoriesTitle", { model: seo.model })}
          modelsTitle={t("seo.relatedModelsTitle", { category: seo.category })}
        />
      )}
      {aboutText && <SeoText title={t("seo.aboutTitle", { subject: seo.h1 })} text={aboutText} />}
      {faq && <FaqSection title={t("seo.faqTitle")} items={faq} />}
    </MainSection>
  );
};
