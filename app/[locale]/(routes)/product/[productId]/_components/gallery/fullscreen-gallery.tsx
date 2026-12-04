"use client";

import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSwipeable } from "react-swipeable";
import { useTranslations } from "next-intl";
import { FullscreenControl } from "./fullscreen-control";
import { ZoomablePhoto } from "./zoomable-photo";

interface FullscreenGalleryProps {
  images: string[];
  alt: string;
  initialIndex?: number;
  onClose: () => void;
}

const FullscreenGallery = ({ images, alt, initialIndex = 0, onClose }: FullscreenGalleryProps) => {
  const t = useTranslations("a11y");
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPrev, setIsPrev] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const showNext = () => {
    setIsPrev(false);
    setZoomed(false);
    setCurrentIndex((index) => (index + 1) % images.length);
  };

  const showPrev = () => {
    setIsPrev(true);
    setZoomed(false);
    setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  };

  // A zoomed photo pans by dragging, so a drag must not flip to the next photo.
  const swipeHandlers = useSwipeable({ onSwipedLeft: showNext, onSwipedRight: showPrev, preventScrollOnSwipe: true });

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      {...(zoomed ? {} : swipeHandlers)}
      onClick={closeOnBackdrop}
    >
      <AnimatePresence>
        <motion.div
          key={images[currentIndex]}
          initial={{ opacity: 0, x: isPrev ? -500 : 500 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isPrev ? 500 : -500 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="relative h-[90%] w-full"
        >
          <ZoomablePhoto
            src={`${process.env.BACKEND_URL}/products/${images[currentIndex]}`}
            alt={alt}
            zoomed={zoomed}
            onToggle={() => setZoomed((value) => !value)}
          />
        </motion.div>
      </AnimatePresence>

      <FullscreenControl label={t("close")} onClick={onClose} className="right-4 top-4">
        &#10005;
      </FullscreenControl>
      {images.length > 1 && (
        <>
          <FullscreenControl label={t("previousPhoto")} onClick={showPrev} className="left-4">
            &#10094;
          </FullscreenControl>
          <FullscreenControl label={t("nextPhoto")} onClick={showNext} className="right-4">
            &#10095;
          </FullscreenControl>
        </>
      )}
    </div>
  );
};

export default FullscreenGallery;
