import { getTranslations } from "next-intl/server";
import { FaqSection } from "@/components/seo/faq-section";
import { SeoText } from "@/components/seo/seo-text";
import { CatalogShortcuts } from "@/components/seo/catalog-shortcuts";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { getModelFamilies } from "@/lib/api";
import { SearchPhrases } from "@/components/seo/search-phrases";
import { CATALOG_RUSSIAN_PHRASES } from "@/lib/seo/russian-search-phrases";
import { JsonLd } from "@/components/seo/json-ld";
import { buildStoreJsonLd } from "@/lib/seo/store-json-ld";
import { buildWebsiteJsonLd } from "@/lib/seo/website-json-ld";
import { SITE_URL } from "@/lib/seo/site-url";
import type { Category, Model } from "@/lib/types";

interface HomeFirstPageExtrasProps {
  locale: string;
  productCount: number;
  models: Model[];
  categories: Category[];
}

/** Посилання на моделі й розділи, текст і FAQ під списком — лише першої сторінки головної. */
export const HomeFirstPageExtras = async ({ locale, productCount, models, categories }: HomeFirstPageExtrasProps) => {
  const t = await getTranslations({ locale });
  // Довгий H1 у питанні FAQ звучить незграбно — там коротка назва розділу.
  const [faq, modelLines] = await Promise.all([
    getCatalogFaq({ locale, subject: t("common.allPartsTitle"), count: productCount }),
    getModelFamilies(),
  ]);

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd(SITE_URL)} />
      <JsonLd data={buildStoreJsonLd(SITE_URL)} />
      <CatalogShortcuts
        models={models}
        modelLines={modelLines}
        categories={categories}
        modelsTitle={t("seo.home.modelsTitle")}
        sectionsTitle={t("seo.home.sectionsTitle")}
      />
      <SeoText title={t("seo.home.title")} text={t("seo.home.text")} />
      <FaqSection title={t("seo.faqTitle")} items={faq} />
      {locale === "uk" && <SearchPhrases title={t("product.passport.searchedTitle")} phrases={CATALOG_RUSSIAN_PHRASES} />}
    </>
  );
};
