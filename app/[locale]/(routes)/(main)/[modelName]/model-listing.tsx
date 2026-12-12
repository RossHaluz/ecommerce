import { getProductsByModel } from "@/actions/get-data";
import MainSection from "@/components/main-section";
import NotFoundItems from "@/components/not-found-items";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fetchModelDetails } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { RelatedCategoryLinks } from "@/components/seo/related-category-links";
import { ModelLineSection } from "@/components/seo/model-line-section";
import { brandedModelName } from "@/lib/seo/model-brand";
import { getModelSeo } from "./model-seo";
import { FaqSection } from "@/components/seo/faq-section";
import { SeoText } from "@/components/seo/seo-text";
import { modelSeoText } from "@/lib/seo/model-texts/model-seo-text";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { SearchPhrases } from "@/components/seo/search-phrases";
import { CatalogBreadcrumbJsonLd } from "@/components/seo/catalog-breadcrumb-json-ld";
import { modelRussianPhrases } from "@/lib/seo/russian-search-phrases";

const Products = dynamic(() => import("../../_components/products"), {
  ssr: true,
});

interface ModelListingProps {
  locale: string;
  modelName: string;
  page?: number;
}

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const ModelListing = async ({ locale, modelName, page = 1 }: ModelListingProps) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [model, products, t] = await Promise.all([
    fetchModelDetails(modelName).catch(notFoundOn404),
    getProductsByModel({ pageSize: 52, modelName, page: String(page) }),
    getTranslations(),
  ]);

  const first = toProductPage(products, page);
  requirePageInRange(page, first.totalPages);
  const productCount = products?.meta?.totalProducts ?? first.products.length;
  const seo = await getModelSeo({ locale, modelName: model.name, productCount });
  // FAQ — лише на першій сторінці: на тридцяти однакових Google бачить дублі.
  const faq = page === 1 && first.products.length ? await getCatalogFaq({ locale, subject: seo.h1, count: productCount }) : null;
  const aboutText = page === 1 ? modelSeoText(locale, modelName) : undefined;

  return (
    <MainSection title={seo.h1} page={page}>
      <CatalogBreadcrumbJsonLd
        locale={locale}
        model={{ label: seo.model, slug: modelName }}
        family={model.family && { label: brandedModelName(model.family.name), slug: model.family.modelName }}
      />
      {first.products.length ? (
        <Products
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          facets={first.facets}
          renderedFor={{ page }}
          modelId={modelName}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      <ModelLineSection locale={locale} model={model} />
      {products?.related && (
        <div className="mt-6">
          <RelatedCategoryLinks
            title={t("seo.modelCategoriesTitle", { model: seo.model })}
            categories={products.related.categories}
            modelSlug={modelName}
          />
        </div>
      )}
      {aboutText && <SeoText title={t("seo.aboutTitle", { subject: seo.h1 })} text={aboutText} />}
      {faq && <FaqSection title={t("seo.faqTitle")} items={faq} />}
      {page === 1 && locale === "uk" && (
        <SearchPhrases title={t("product.passport.searchedTitle")} phrases={modelRussianPhrases(seo.model)} />
      )}
    </MainSection>
  );
};
