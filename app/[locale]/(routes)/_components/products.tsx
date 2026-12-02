"use client";
import { FC, Suspense, type ReactNode } from "react";
import type { CatalogScope } from "@/features/catalog";
import type { ListParams } from "@/features/catalog/lib/list-params";
import { Product } from "@/lib/types";
import type { SearchFacet } from "@/features/search/model/types";
import { LiveProducts } from "./live-products";
import { ProductListLayout } from "./product-list-layout";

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

/**
 * Fallback — серверна сторінка: саме вона потрапляє в кешований HTML (і для
 * Google), а живий список, що читає адресу, підхоплює її після гідратації.
 */
const Products: FC<ProductsProps> = ({ products, page, totalPages, renderedFor, categoryId, modelId, inline, facets }) => {
  const firstPage = { products, page: Number(page), totalPages: Number(totalPages), facets };

  return (
    <Suspense
      fallback={
        <ProductListLayout
          items={products}
          page={firstPage.page}
          totalPages={firstPage.totalPages}
          canShowMore={firstPage.page < firstPage.totalPages}
          inline={inline}
        />
      }
    >
      <LiveProducts scope={{ categoryId, modelId }} firstPage={firstPage} renderedFor={renderedFor} inline={inline} />
    </Suspense>
  );
};

export default Products;
