"use client";

import { CircleCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export const ModelRatingThanks = () => {
  const t = useTranslations("modelRating");

  return (
    <p role="status" className="m-0 flex items-center gap-2 text-base font-extrabold">
      <CircleCheck size={22} className="shrink-0 text-[#1E8E3E]" aria-hidden />
      {t("thanks")}
    </p>
  );
};
