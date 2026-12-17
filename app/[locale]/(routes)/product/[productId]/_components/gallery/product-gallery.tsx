"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ZoomIn } from "lucide-react";
import { afterNextPaint } from "@/lib/after-next-paint";
import { PhotoViewer } from "./viewer/photo-viewer";
import { VIEWER_SURFACE } from "./viewer/viewer-surface";
import ImageNotFound from "/public/images/image-not-found.jpg";
import { GallerySlides } from "./gallery-slides";
import { GalleryThumbs } from "./gallery-thumbs";
import { slideIndexAt } from "./slide-index";

interface ProductGalleryProps {
  images: { id: string; url: string }[];
  /** Опис деталі для фото (productImageAlt); кожен слайд додає свій номер. */
  alt?: string;
  /** Рядок під фото в повноекранному перегляді (ціна й «Купити»). */
  viewerFooter?: ReactNode;
}

/** Фото 4:3 на всю ширину картки, лічильник, мініатюри; тап — повноекранний перегляд. */
export const ProductGallery = ({ images, alt: partAlt, viewerFooter }: ProductGalleryProps) => {
  const t = useTranslations("product");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [fullscreenFrom, setFullscreenFrom] = useState<number | null>(null);
  const [opening, setOpening] = useState(false);
  const alt = partAlt || t("imageAlt");

  if (!images?.length) {
    return (
      <section className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#FFFDFD]">
        <Image src={ImageNotFound} alt={alt} fill className="object-contain" />
      </section>
    );
  }

  const syncActive = () => {
    const el = scrollerRef.current;
    if (el) setActive(slideIndexAt(el.scrollLeft, el.clientWidth, images.length));
  };

  const showSlide = (index: number) => {
    const el = scrollerRef.current;
    el?.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  // Mounting the dialog inside the tap cost ~200 ms of INP on a phone, so the tap only darkens the screen. Not a transition:
  // Radix finishes its mount in one task anyway, and the transition showed the viewer later.
  const openViewer = (index: number) => {
    setOpening(true);
    afterNextPaint(() => {
      setOpening(false);
      setFullscreenFrom(index);
    });
  };

  return (
    <section className="-mx-4 flex flex-col gap-2.5 bg-[#FFFDFD] pb-3.5 lg:mx-0 lg:flex-row lg:gap-3 lg:rounded-xl lg:p-4">
      <div className="relative min-w-0 lg:order-2 lg:flex-1">
        <GallerySlides images={images} alt={alt} scrollerRef={scrollerRef} onScroll={syncActive} onOpen={openViewer} />
        {images.length > 1 && (
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-[rgba(30,30,30,0.72)] px-3 py-1 text-[13px] font-bold text-white">
            <ZoomIn size={14} className="hidden lg:block" aria-hidden />
            {active + 1} / {images.length}
          </span>
        )}
      </div>

      {images.length > 1 && (
        // On a phone the strip pushed «Купити» below the first screen; photos swipe and the counter shows the count.
        <div className="hidden lg:order-1 lg:block">
          <GalleryThumbs images={images} active={active} onSelect={showSlide} />
        </div>
      )}

      {opening && <div aria-hidden className={VIEWER_SURFACE} />}
      {fullscreenFrom !== null && (
        <PhotoViewer
          images={images}
          alt={alt}
          initialIndex={fullscreenFrom}
          onClose={() => setFullscreenFrom(null)}
          footer={viewerFooter}
        />
      )}
    </section>
  );
};
