"use client";

import { usePathname } from "@/i18n/routing";
import { floatingLayerClass } from "@/features/floating-layers";
import { useModelRating } from "../hooks/use-model-rating";
import { ModelRatingCard } from "./model-rating-card";

/**
 * «How easy was it to find your model?» right after a pick, as on dok.ua — only over a list (floating-layers rule).
 * On a computer it sits above the contacts and «to top» buttons on the right; on a phone at the bottom.
 */
export const ModelRating = () => {
  const pathname = usePathname();
  const { model, stars, sent, choose, send, close } = useModelRating();
  if (!model || floatingLayerClass("modelRating", pathname) === null) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-[46] pb-[env(safe-area-inset-bottom)] lg:inset-x-auto lg:bottom-44 lg:right-6 lg:w-[360px]">
      <ModelRatingCard model={model} stars={stars} sent={sent} onChoose={choose} onSend={send} onClose={close} />
    </div>
  );
};
