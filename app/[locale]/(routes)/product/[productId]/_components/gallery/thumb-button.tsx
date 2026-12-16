"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { productImageUrl } from "@/entities/product/model/product-image-url";
import { cn } from "@/lib/utils";

interface ThumbButtonProps {
  url: string;
  /** 1-based, for «Фото 3». */
  number: number;
  current: boolean;
  onSelect: () => void;
  /** Size and the current/idle frame — each strip draws its own. */
  className: string;
}

/** One photo thumbnail that switches the big photo. */
export const ThumbButton = forwardRef<HTMLButtonElement, ThumbButtonProps>(
  ({ url, number, current, onSelect, className }, ref) => {
    const t = useTranslations("a11y");

    return (
      <button
        ref={ref}
        type="button"
        onClick={onSelect}
        aria-label={t("photo", { number })}
        aria-current={current}
        className={cn("relative shrink-0 overflow-hidden rounded-md", className)}
      >
        <Image src={productImageUrl(url) ?? ""} alt="" fill sizes="80px" className="object-cover" />
      </button>
    );
  }
);
ThumbButton.displayName = "ThumbButton";
