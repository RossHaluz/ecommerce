"use client";

import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { STARS, type Stars } from "../model/model-rating";

interface RatingStarsProps {
  value: Stars | null;
  onChange: (stars: Stars) => void;
}

export const RatingStars = ({ value, onChange }: RatingStarsProps) => {
  const t = useTranslations("modelRating");

  return (
    <div role="radiogroup" aria-label={t("question")} className="flex gap-1">
      {STARS.map((stars) => (
        <button
          key={stars}
          type="button"
          role="radio"
          aria-checked={value === stars}
          aria-label={t("star", { count: stars })}
          onClick={() => onChange(stars)}
          className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-[#F2F2F2]"
        >
          <Star
            size={30}
            strokeWidth={1.6}
            aria-hidden
            className={cn(value !== null && stars <= value ? "fill-[#F5A623] text-[#F5A623]" : "text-[#9A9A9A]")}
          />
        </button>
      ))}
    </div>
  );
};
