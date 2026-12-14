"use client";

import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { hasStickyBottomBar } from "@/lib/routing/has-sticky-bottom-bar";
import { useModelRating } from "../hooks/use-model-rating";
import { ModelRatingCard } from "./model-rating-card";

/**
 * «How easy was it to find your model?» right after a pick, as on dok.ua. On a computer it sits above the
 * contacts and «to top» buttons on the right; on a phone at the bottom, but never over a «Buy» bar.
 */
export const ModelRating = () => {
  const pathname = usePathname();
  const { model, stars, sent, choose, send, close } = useModelRating();
  if (!model) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-[46] pb-[env(safe-area-inset-bottom)] lg:inset-x-auto lg:bottom-44 lg:right-6 lg:w-[360px]",
        { "max-lg:hidden": hasStickyBottomBar(pathname) },
      )}
    >
      <ModelRatingCard model={model} stars={stars} sent={sent} onChoose={choose} onSend={send} onClose={close} />
    </div>
  );
};
