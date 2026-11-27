import { getProductsByModel } from "@/actions/get-data";
import MainSection from "@/components/main-section";
import NotFoundItems from "@/components/not-found-items";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fetchModelDetails } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { RelatedCategoryLinks } from "@/components/seo/related-category-links";
import { getModelSeo } from "./model-seo";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";

const Products = dynamic(() => import("../../_components/products"), {
  ssr: true,
});

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const ModelListing = async ({ locale, modelName }: { locale: string; modelName: string }) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [model, products, t] = await Promise.all([
    fetchModelDetails(modelName).catch(notFoundOn404),
    getProductsByModel({ pageSize: 52, modelName }),
    getTranslations(),
  ]);

  const first = toProductPage(products);
  const productCount = products?.meta?.totalProducts ?? first.products.length;
  const seo = await getModelSeo({ locale, modelName: model.name, productCount });
  const faq = first.products.length ? await getCatalogFaq({ locale, subject: seo.h1, count: productCount }) : null;

  return (
    <MainSection title={seo.h1}>
      {first.products.length ? (
        <Products
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          modelId={modelName}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      {products?.related && (
        <div className="mt-6">
          <RelatedCategoryLinks
            title={t("seo.modelCategoriesTitle", { model: seo.model })}
            categories={products.related.categories}
            modelSlug={modelName}
          />
        </div>
      )}
      {faq && <FaqSection title={t("seo.faqTitle")} items={faq} />}
    </MainSection>
  );
};
