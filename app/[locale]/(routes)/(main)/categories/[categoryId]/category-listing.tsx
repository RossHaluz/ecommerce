import NotFoundItems from "@/components/not-found-items";
import MainSection from "@/components/main-section";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { fetchCategoryProducts, getModelFamilies } from "@/lib/api";
import { withModelLinesFirst } from "@/lib/seo/covering-model-lines";
import { notFoundOn404 } from "@/lib/api/not-found-on-404";
import { RelatedModelLinks } from "@/components/seo/related-model-links";
import { SeoText } from "@/components/seo/seo-text";
import { FaqSection } from "@/components/seo/faq-section";
import { getCatalogFaq } from "@/lib/seo/catalog-faq";
import { categoryIntroText } from "@/lib/seo/category-texts/category-intro-text";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { getCategorySeo } from "./category-seo";
import { CatalogBreadcrumbJsonLd } from "@/components/seo/catalog-breadcrumb-json-ld";

const Products = dynamic(() => import("@/app/[locale]/(routes)/_components/products"), {
  ssr: true,
});

interface CategoryListingProps {
  locale: string;
  categoryId: string;
  page?: number;
}

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const CategoryListing = async ({ locale, categoryId, page = 1 }: CategoryListingProps) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [category, t, modelLines] = await Promise.all([
    fetchCategoryProducts({ categorySlug: categoryId, pageSize: "50", page }).catch(notFoundOn404),
    getTranslations(),
    getModelFamilies(),
  ]);

  const first = toProductPage(category, page);
  requirePageInRange(page, first.totalPages);
  const productCount = category.meta?.totalItem ?? first.products.length;
  const seo = await getCategorySeo({ locale, categorySlug: categoryId, categoryName: category.category.name, productCount });
  // Текст і FAQ — лише на першій сторінці: на тридцяти однакових Google бачить дублі.
  const isFirstPage = page === 1;
  const faq = isFirstPage ? await getCatalogFaq({ locale, subject: seo.h1, count: productCount }) : null;
  const introText = categoryIntroText(locale, categoryId, category.category.desctiption);

  return (
    <MainSection title={seo.h1} page={page}>
      <CatalogBreadcrumbJsonLd locale={locale} category={{ label: seo.category, slug: categoryId }} />
      {first.products.length ? (
        <Products
          key={categoryId}
          products={first.products}
          page={first.page}
          totalPages={first.totalPages}
          facets={first.facets}
          renderedFor={{ page }}
          categoryId={categoryId}
        />
      ) : (
        <NotFoundItems text={t("filters.notFoundInCategory")} />
      )}
      {category.related && (
        <div className="mt-6">
          <RelatedModelLinks
            title={t("seo.categoryModelsTitle", { category: seo.category })}
            models={withModelLinesFirst(category.related.models, modelLines)}
            categorySlug={categoryId}
          />
        </div>
      )}
      {/* Поле з опечаткою — так у схемі. */}
      {isFirstPage && introText && <SeoText title={t("seo.aboutTitle", { subject: seo.h1 })} text={introText} />}
      {faq && <FaqSection title={t("seo.faqTitle")} items={faq} />}
    </MainSection>
  );
};
