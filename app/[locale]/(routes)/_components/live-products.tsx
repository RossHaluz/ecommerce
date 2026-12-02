"use client";
import { FC, useEffect, useRef, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import NotFoundItems from "@/components/not-found-items";
import { useListParams, useProductList, type CatalogScope } from "@/features/catalog";
import type { ProductPage } from "@/features/catalog/fetch-product-page";
import type { ListParams } from "@/features/catalog/lib/list-params";
import { ProductListLayout } from "./product-list-layout";
import { FeatureChips } from "@/features/catalog/components/feature-chips/feature-chips";

interface LiveProductsProps {
  scope: CatalogScope;
  firstPage: ProductPage;
  renderedFor?: ListParams;
  inline?: ReactNode;
}

/** Список, що слідує за адресою: сторінка, сортування, наявність. */
export const LiveProducts: FC<LiveProductsProps> = ({ scope, firstPage, renderedFor, inline }) => {
  const t = useTranslations("filters");
  const { page: urlPage, searchValue } = useListParams();
  const search = useSearchParams().toString();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isPlaceholderData } =
    useProductList(scope, firstPage, renderedFor);
  const previousPage = useRef(urlPage);

  // Лише на зміну сторінки, а не на «Показати ще» і не на перше відкриття.
  useEffect(() => {
    if (previousPage.current === urlPage) return;
    previousPage.current = urlPage;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [urlPage]);

  const pages = data.pages;
  const lastPage = pages[pages.length - 1];
  const items = pages.flatMap((p) => p.products);
  // У пошуку свої чипи «Уточніть» (дописують слово до запиту) — двох рядів схожих чипів не треба.
  const chips = !searchValue && <FeatureChips facets={pages[0].facets ?? []} />;

  // Фільтр з адреси (напр. «в наявності») може не дати нічого — раніше це казав сервер.
  if (!isPlaceholderData && items.length === 0) {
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
      <ProductListLayout
        items={items}
        page={lastPage.page}
        totalPages={lastPage.totalPages}
        canShowMore={Boolean(hasNextPage)}
        isFetchingMore={isFetchingNextPage}
        isStale={isPlaceholderData}
        onShowMore={() => fetchNextPage()}
        inline={inline}
        search={search}
      />
    </>
  );
};
