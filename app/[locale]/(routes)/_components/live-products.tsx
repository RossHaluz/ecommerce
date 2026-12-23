"use client";
import { FC, Suspense, useEffect, useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import NotFoundItems from "@/components/not-found-items";
import { useProductList, type CatalogScope } from "@/features/catalog";
import type { ProductPage } from "@/features/catalog/fetch-product-page";
import type { ListParams } from "@/features/catalog/lib/list-params";
import type { UrlListParams } from "@/features/catalog/lib/url-list-params";
import { catalogPageType } from "@/features/catalog/lib/catalog-page-type";
import { ListLoadError } from "@/features/catalog/components/list-load-error/list-load-error";
import { trackEvent } from "@/lib/analytics/gtag";
import { ProductListLayout } from "./product-list-layout";
import { FeatureChips } from "@/features/catalog/components/feature-chips/feature-chips";

interface LiveProductsProps {
  scope: CatalogScope;
  firstPage: ProductPage;
  url: UrlListParams;
  renderedFor?: ListParams;
  inline?: ReactNode;
}

/** Список, що слідує за адресою: сторінка, сортування, наявність. */
export const LiveProducts: FC<LiveProductsProps> = ({ scope, firstPage, url, renderedFor, inline }) => {
  const t = useTranslations("filters");
  const { page: urlPage, searchValue } = url.params;
  const { data, error, isFetchNextPageError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage, isPlaceholderData } =
    useProductList(scope, firstPage, url.params, renderedFor);
  const previousPage = useRef(urlPage);
  // Після збою placeholder зникає і data стає undefined — показуємо те, що людина вже бачила.
  const lastShown = useRef(data ?? { pages: [firstPage] });
  if (data) lastShown.current = data;
  const loadFailed = !data && Boolean(error);
  const failed = loadFailed || isFetchNextPageError;

  // Лише на зміну сторінки, а не на «Показати ще» і не на перше відкриття.
  useEffect(() => {
    if (previousPage.current === urlPage) return;
    previousPage.current = urlPage;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [urlPage]);

  useEffect(() => {
    if (failed) trackEvent("catalog_load_error", { page_type: catalogPageType(scope, searchValue) });
    // scope — новий об'єкт на кожен рендер; подія потрібна раз на збій, а не на рендер.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed]);

  const pages = lastShown.current.pages;
  const lastPage = pages[pages.length - 1];
  const items = pages.flatMap((p) => p.products);
  // У пошуку свої чипи «Уточніть» (дописують слово до запиту) — двох рядів схожих чипів не треба.
  // Чипи читають адресу самі — своя межа, щоб перемальовувались у браузері лише вони, а не список.
  const chips = !searchValue && (
    <Suspense fallback={null}>
      <FeatureChips facets={pages[0].facets ?? []} />
    </Suspense>
  );
  const failure = failed && <ListLoadError onRetry={() => (loadFailed ? refetch() : fetchNextPage())} />;

  // Фільтр з адреси (напр. «в наявності») може не дати нічого — раніше це казав сервер.
  if (!loadFailed && !isPlaceholderData && items.length === 0) {
    return (
      <>
        {chips}
        <NotFoundItems text={t("notFoundInCategory")} />
      </>
    );
  }

  return (
    <>
      {chips}
      {failure}
      <ProductListLayout
        items={items}
        page={lastPage.page}
        totalPages={lastPage.totalPages}
        canShowMore={Boolean(hasNextPage) && !isFetchNextPageError}
        isFetchingMore={isFetchingNextPage}
        isStale={isPlaceholderData}
        onShowMore={() => fetchNextPage()}
        inline={inline}
        search={url.search}
      />
    </>
  );
};
