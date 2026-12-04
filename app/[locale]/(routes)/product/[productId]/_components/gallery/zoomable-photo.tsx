"use client";

import { useLayoutEffect, useRef, type MouseEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { PHOTO_ZOOM, zoomScrollOffset } from "./zoom-scroll";

interface ZoomablePhotoProps {
  src: string;
  alt: string;
  zoomed: boolean;
  onToggle: () => void;
}

/**
 * Tap zooms into the tapped spot, tap again zooms out. Zoomed photo pans with native scrolling —
 * buyers of a used part want to see the scratches (Clarity: most dead taps were on this photo).
 */
export const ZoomablePhoto = ({ src, alt, zoomed, onToggle }: ZoomablePhotoProps) => {
  const t = useTranslations("a11y");
  const boxRef = useRef<HTMLDivElement>(null);
  const tapRef = useRef({ x: 0, y: 0 });

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box || !zoomed) return;
    const { left, top } = zoomScrollOffset(tapRef.current, { width: box.clientWidth, height: box.clientHeight });
    box.scrollTo({ left, top });
  }, [zoomed]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (rect) tapRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    onToggle();
  };

  const percent = zoomed ? PHOTO_ZOOM * 100 : 100;

  return (
    <div ref={boxRef} className={cn("h-full w-full", zoomed ? "overflow-auto" : "overflow-hidden")}>
      <button
        type="button"
        onClick={handleClick}
        aria-label={t(zoomed ? "unzoomPhoto" : "zoomPhoto")}
        style={{ width: `${percent}%`, height: `${percent}%` }}
        className={cn("relative block", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
      >
        <Image src={src} alt={alt} fill sizes={`${percent}vw`} className="object-contain" priority />
      </button>
    </div>
  );
};
