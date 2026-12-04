"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { usePriceFormatter } from "@/hooks/use-price-formatter";
import { StockStatus } from "@/entities/product/ui/stock-status";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import ProductBtn from "../product-btn";
import { FavoriteButton } from "@/features/favorites";
import { AskPriceButton } from "@/features/ask-price";
import { MAIN_BUY_CTA_ID } from "./main-buy-cta";
import { isStickyBarVisible, STICKY_BAR_THRESHOLD } from "./sticky-bar-visibility";

/** Телефон: ціна й «Купити» завжди під пальцем, поки гортають фото й характеристики. */
export const StickyBuyBar = ({ product }: { product: Product }) => {
  const t = useTranslations("product");
  const [visible, setVisible] = useState(false);
  const { format } = usePriceFormatter();

  useEffect(() => {
    const cta = document.getElementById(MAIN_BUY_CTA_ID);
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(isStickyBarVisible(entry)), {
      threshold: STICKY_BAR_THRESHOLD,
    });
    observer.observe(cta);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      data-testid="sticky-buy-bar"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 bg-[#FFFDFD] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.12)] transition-transform duration-200 lg:hidden",
        // invisible, а не aria-hidden: прихована кнопка не має ловити фокус клавіатури.
        visible ? "translate-y-0" : "invisible translate-y-full"
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-lg font-extrabold text-[#C0092A] min-[375px]:text-xl">
          {Number(product.price) ? format(product.price) : t("negotiablePrice")}
        </span>
        <StockStatus quantity={product.quantity} className="text-xs font-bold" />
      </div>
      <FavoriteButton product={product} variant="outline" className="h-12 w-12 shrink-0" />
      {/* A fixed 160px button left a 320–360px phone ~60px for the price, so it wrapped under the heart. */}
      <div className="min-w-0 max-w-[160px] flex-1">
        {Number(product.price) ? (
          <ProductBtn item={product} compact className="h-12 text-base" />
        ) : (
          <AskPriceButton product={product} variant="bar" />
        )}
      </div>
    </div>
  );
};
