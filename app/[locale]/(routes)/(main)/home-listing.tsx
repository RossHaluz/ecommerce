import { getAllProducts, getCategories, getModels } from "@/actions/get-data";
import MainSection from "@/components/main-section";
import NotFoundItems from "@/components/not-found-items";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { SeoText } from "@/components/seo/seo-text";
import { getPageSeo } from "@/lib/seo/page-seo";
import { CatalogShortcuts } from "@/components/seo/catalog-shortcuts";

const Products = dynamic(() => import("../_components/products"), {
  ssr: true,
});

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const HomeListing = async ({ locale }: { locale: string }) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [data, t, seo, models, categories] = await Promise.all([
    getAllProducts({ pageSize: 52 }),
    getTranslations(),
    getPageSeo(locale, "home"),
    getModels(),
    getCategories(),
  ]);
  const first = toProductPage(data);

  if (!first.products.length) {
    return <NotFoundItems text={t("filters.notFoundInCategory")} />;
  }

  // Довгий H1 у питанні FAQ звучить незграбно — там коротка назва розділу.
  const faq = await getCatalogFaq({ locale, subject: t("common.allPartsTitle"), count: data?.meta?.totalProducts ?? first.products.length });

  return (
    <MainSection title={seo.h1}>
      <Products products={first.products} page={first.page} totalPages={first.totalPages} />
      <CatalogShortcuts
        models={models ?? []}
        categories={categories ?? []}
        modelsTitle={t("seo.home.modelsTitle")}
        sectionsTitle={t("seo.home.sectionsTitle")}
      />
      <SeoText title={t("seo.home.title")} text={t("seo.home.text")} />
      <FaqSection title={t("seo.faqTitle")} items={faq} />
    </MainSection>
  );
};
