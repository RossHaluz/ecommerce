"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSwipeable } from "react-swipeable";
import { useTranslations } from "next-intl";
import { productImageUrl } from "@/entities/product/model/product-image-url";
import { FullscreenControl } from "./fullscreen-control";
import { ZoomablePhoto } from "./zoomable-photo";

interface ViewerStageProps {
  url: string;
  alt: string;
  back: boolean;
  zoomed: boolean;
  /** More than one photo: arrows and swipes flip them. */
  canStep: boolean;
  onStep: (delta: number) => void;
  onToggleZoom: () => void;
}

/** The photo itself: swipe or arrows to flip, tap to zoom into the tapped spot. */
export const ViewerStage = ({ url, alt, back, zoomed, canStep, onStep, onToggleZoom }: ViewerStageProps) => {
  const t = useTranslations("a11y");
  const swipe = useSwipeable({ onSwipedLeft: () => onStep(1), onSwipedRight: () => onStep(-1), preventScrollOnSwipe: true });

  return (
    // A zoomed photo pans by dragging, so a drag must not flip to the next photo.
    <div className="relative min-h-0 flex-1 overflow-hidden" {...(zoomed || !canStep ? {} : swipe)}>
      <AnimatePresence initial={false}>
        <motion.div
          key={url}
          initial={{ opacity: 0, x: back ? -500 : 500 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: back ? 500 : -500 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <ZoomablePhoto src={productImageUrl(url) ?? ""} alt={alt} zoomed={zoomed} onToggle={onToggleZoom} />
        </motion.div>
      </AnimatePresence>
      {canStep && (
        <>
          <FullscreenControl label={t("previousPhoto")} onClick={() => onStep(-1)} className="left-3 top-1/2 -translate-y-1/2">
            &#10094;
          </FullscreenControl>
          <FullscreenControl label={t("nextPhoto")} onClick={() => onStep(1)} className="right-3 top-1/2 -translate-y-1/2">
            &#10095;
          </FullscreenControl>
        </>
      )}
    </div>
  );
};
