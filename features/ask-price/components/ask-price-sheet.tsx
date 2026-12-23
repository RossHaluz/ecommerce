"use client";

import { useState, type ReactNode } from "react";
import { useOpenedOnce } from "@/hooks/use-opened-once";
import type { AskPriceSubject } from "../model/ask-price-text";
import { trackAskPriceOpen } from "../model/track-ask-price-open";
import { AskPricePanel } from "./ask-price-panel";

interface AskPriceSheetProps {
  product: AskPriceSubject;
  /** Кнопка «Дізнатися ціну»: кожне місце малює її по-своєму, шторка одна. */
  renderTrigger: (open: () => void) => ReactNode;
}

/** Для товару з договірною ціною: «Купити» без ціни не натискають, а запитати ціну — легко. */
export const AskPriceSheet = ({ product, renderTrigger }: AskPriceSheetProps) => {
  const [open, setOpen] = useState(false);
  const opened = useOpenedOnce(open);

  return (
    <>
      {renderTrigger(() => {
        setOpen(true);
        trackAskPriceOpen(product.id);
      })}
      {opened && <AskPricePanel product={product} open={open} onOpenChange={setOpen} />}
    </>
  );
};
