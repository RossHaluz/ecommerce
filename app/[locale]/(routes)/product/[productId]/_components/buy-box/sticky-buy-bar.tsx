"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CompactBuyRow } from "./compact-buy-row";
import { MAIN_BUY_CTA_ID } from "./main-buy-cta";
import { isStickyBarVisible, STICKY_BAR_THRESHOLD } from "./sticky-bar-visibility";

/** Телефон: ціна й «Купити» завжди під пальцем, поки гортають фото й характеристики. */
export const StickyBuyBar = ({ product }: { product: Product }) => {
  const [visible, setVisible] = useState(false);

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
        "fixed inset-x-0 bottom-0 z-40 bg-[#FFFDFD] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.12)] transition-transform duration-200 lg:hidden",
        // invisible, а не aria-hidden: прихована кнопка не має ловити фокус клавіатури.
        visible ? "translate-y-0" : "invisible translate-y-full"
      )}
    >
      <CompactBuyRow product={product} />
    </div>
  );
};
