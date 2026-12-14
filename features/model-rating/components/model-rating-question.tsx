"use client";

import { useTranslations } from "next-intl";
import { FloatingCardClose } from "@/components/floating-card/floating-card-close";
import { brandedModelName } from "@/lib/seo/model-brand";

export const ModelRatingQuestion = ({ model, onClose }: { model: string; onClose: () => void }) => {
  const t = useTranslations("modelRating");

  return (
    <div className="flex items-start gap-3">
      <div className="flex flex-1 flex-col gap-1 lg:gap-1.5">
        <p className="m-0 text-base font-extrabold leading-tight lg:text-lg">{t("title", { model: brandedModelName(model) })}</p>
        <p className="m-0 text-[13px] leading-snug text-[#484848] lg:text-sm lg:leading-normal">{t("question")}</p>
      </div>
      <FloatingCardClose label={t("close")} onClose={onClose} />
    </div>
  );
};
