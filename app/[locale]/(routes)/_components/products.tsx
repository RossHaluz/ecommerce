"use client";
import { FC, Suspense, type ReactNode } from "react";
import type { CatalogScope } from "@/features/catalog";
import { DEFAULT_LIST_PARAMS, type ListParams } from "@/features/catalog/lib/list-params";
import { WithUrlListParams } from "@/features/catalog/components/url-list-params/with-url-list-params";
import { Product } from "@/lib/types";
import type { SearchFacet } from "@/features/search/model/types";
import { LiveProducts } from "./live-products";

interface ProductsProps extends CatalogScope {
  products: Product[];
  page: number;
  totalPages: number;
  /** Параметри, для яких сервер відрендерив `products`; за замовчуванням — перша сторінка без фільтрів. */
  renderedFor?: ListParams;
  /** Блок на всю ширину після перших карток. */
  inline?: ReactNode;
  /** Ознаки з серверної відповіді — без них чипи над списком з'являлись лише після першого фільтра. */
  facets?: SearchFacet[];
}

/** Кешований HTML (і Google) отримує серверну сторінку, а після гідратації список іде за адресою. */
const Products: FC<ProductsProps> = ({ products, page, totalPages, renderedFor, categoryId, modelId, inline, facets }) => {
  const firstPage = { products, page: Number(page), totalPages: Number(totalPages), facets };

  return (
    <WithUrlListParams initial={renderedFor ?? DEFAULT_LIST_PARAMS}>
      {(url) => (
        // Нічого всередині не чекає — межа лише дає гідратувати 24 картки з паузами, а не одним довгим завданням.
        <Suspense>
          <LiveProducts scope={{ categoryId, modelId }} firstPage={firstPage} url={url} renderedFor={renderedFor} inline={inline} />
        </Suspense>
      )}
    </WithUrlListParams>
  );
};

export default Products;
