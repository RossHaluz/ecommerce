import NotFoundItems from "@/components/not-found-items";
import MainSection from "@/components/main-section";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fetchCategoryProducts } from "@/lib/api";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { RelatedModelLinks } from "@/components/seo/related-model-links";
import { SeoText } from "@/components/seo/seo-text";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { getCategorySeo } from "./category-seo";

const Products = dynamic(() => import("@/app/[locale]/(routes)/_components/products"), {
  ssr: true,
});

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const CategoryListing = async ({ locale, categoryId }: { locale: string; categoryId: string }) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [category, t] = await Promise.all([
    fetchCategoryProducts({ categorySlug: categoryId, pageSize: "50" }).catch(notFoundOn404),
    getTranslations(),
  ]);

  const first = toProductPage(category);
  const productCount = category.meta?.totalItem ?? first.products.length;
  const seo = await getCategorySeo({ locale, categoryName: category.category.name, productCount });
  const faq = await getCatalogFaq({ locale, subject: seo.h1, count: productCount });

  return (
    <MainSection title={seo.h1}>
      {first.products.length ? (
        <Products
          key={categoryId}
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          categoryId={categoryId}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      {category.related && (
        <div className="mt-6">
          <RelatedModelLinks
            title={t("seo.categoryModelsTitle", { category: seo.category })}
            models={category.related.models}
            categorySlug={categoryId}
          />
        </div>
      )}
      {/* Текст у базі лише українською — на /pl він був би чужою мовою на сторінці. Поле з опечаткою — так у схемі. */}
      {locale === "uk" && <SeoText title={t("seo.aboutTitle", { subject: seo.h1 })} text={category.category.desctiption ?? ""} />}
      <FaqSection title={t("seo.faqTitle")} items={faq} />
    </MainSection>
  );
};
