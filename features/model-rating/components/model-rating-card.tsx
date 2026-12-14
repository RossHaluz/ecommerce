"use client";

import { useTranslations } from "next-intl";
import { FloatingCard } from "@/components/floating-card/floating-card";
import { floatingCardActionClass } from "@/components/floating-card/floating-card-action";
import type { Stars } from "../model/model-rating";
import { ModelRatingQuestion } from "./model-rating-question";
import { ModelRatingThanks } from "./model-rating-thanks";
import { RatingStars } from "./rating-stars";

interface ModelRatingCardProps {
  model: string;
  stars: Stars | null;
  sent: boolean;
  onChoose: (stars: Stars) => void;
  onSend: () => void;
  onClose: () => void;
}

export const ModelRatingCard = ({ model, stars, sent, onChoose, onSend, onClose }: ModelRatingCardProps) => {
  const t = useTranslations("modelRating");

  return (
    <FloatingCard label={t("label")}>
      {sent ? (
        <ModelRatingThanks />
      ) : (
        <>
          <ModelRatingQuestion model={model} onClose={onClose} />
          <RatingStars value={stars} onChange={onChoose} />
          <button type="button" onClick={onSend} disabled={!stars} className={floatingCardActionClass}>
            {t("send")}
          </button>
        </>
      )}
    </FloatingCard>
  );
};
