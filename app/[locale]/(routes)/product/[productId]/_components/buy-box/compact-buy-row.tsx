"use client";

import { useTranslations } from "next-intl";
import { usePriceFormatter } from "@/hooks/use-price-formatter";
import { StockStatus } from "@/entities/product/ui/stock-status";
import type { Product } from "@/lib/types";
import ProductBtn from "../product-btn";
import { FavoriteButton } from "@/features/favorites";
import { AskPriceButton } from "@/features/ask-price";

/** Ціна, наявність, обране й «Купити» одним рядком — там, де повного блоку покупки не видно. */
export const CompactBuyRow = ({ product }: { product: Product }) => {
  const t = useTranslations("product");
  const { format } = usePriceFormatter();
  const priced = Boolean(Number(product.price));

  return (
    <div className="flex items-center gap-3">
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-lg font-extrabold text-[#C0092A] min-[375px]:text-xl">
          {priced ? format(product.price) : t("negotiablePrice")}
        </span>
        <StockStatus quantity={product.quantity} className="text-xs font-bold" />
      </div>
      <FavoriteButton product={product} variant="outline" className="h-12 w-12 shrink-0" />
      {/* A fixed 160px button left a 320–360px phone ~60px for the price, so it wrapped under the heart. */}
      <div className="min-w-0 max-w-[160px] flex-1">
        {priced ? (
          <ProductBtn item={product} compact className="h-12 text-base" />
        ) : (
          <AskPriceButton product={product} variant="bar" />
        )}
      </div>
    </div>
  );
};
