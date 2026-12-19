import { getCategories, getModels } from "@/actions/get-data";
import MainSection from "@/components/main-section";
import NotFoundItems from "@/components/not-found-items";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { toProductPage } from "@/features/catalog/fetch-product-page";
import { getPageSeo } from "@/lib/seo/page-seo";
import { requirePageInRange } from "@/features/catalog/server/list-page";
import { HomeFirstPageExtras } from "./home-first-page-extras";
import { localizeCategoryTree } from "@/entities/category/model/category-names/localized-category-name";
import { loadHomeProducts } from "./load-home-products";

const Products = dynamic(() => import("../_components/products"), {
  ssr: true,
});

// searchParams навмисно не читаємо: сторінка кешується, а фільтри з адреси
// підхоплює список у браузері (useListParams).
export const HomeListing = async ({ locale, page = 1 }: { locale: string; page?: number }) => {
  // Без цього getTranslations читає мову з headers() і сторінка стає динамічною.
  setRequestLocale(locale);
  const [data, t, seo, models, categories] = await Promise.all([
    loadHomeProducts(page),
    getTranslations(),
    getPageSeo(locale, "home"),
    getModels(),
    getCategories(),
  ]);
  const first = toProductPage(data, page);
  requirePageInRange(page, first.totalPages);

  if (!first.products.length) {
    return <NotFoundItems text={t("filters.notFoundInCategory")} />;
  }

  return (
    <MainSection title={seo.h1} page={page}>
      <Products products={first.products} page={first.page} totalPages={first.totalPages} renderedFor={{ page }} />
      {/* Посилання, текст і FAQ — лише на першій сторінці: на сторінках 2+ вони були б дублями. */}
      {page === 1 && (
        <HomeFirstPageExtras
          locale={locale}
          productCount={data.meta?.totalProducts ?? first.products.length}
          models={models ?? []}
          categories={localizeCategoryTree(categories ?? [], locale)}
        />
      )}
    </MainSection>
  );
};
