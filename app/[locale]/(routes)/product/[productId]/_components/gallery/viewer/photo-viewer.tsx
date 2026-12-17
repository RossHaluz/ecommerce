"use client";

import { useEffect, type KeyboardEvent, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { trackEvent } from "@/lib/analytics/gtag";
import { keyStep } from "./photo-step";
import { usePhotoStepper } from "./use-photo-stepper";
import { ViewerStage } from "./viewer-stage";
import { ViewerThumbs } from "./viewer-thumbs";
import { ViewerTopBar } from "./viewer-top-bar";
import { VIEWER_SURFACE } from "./viewer-surface";

interface PhotoViewerProps {
  images: { id: string; url: string }[];
  alt: string;
  initialIndex: number;
  onClose: () => void;
  /** The row under the photos — price and «Купити» for a part on sale, nothing for a sold one. */
  footer?: ReactNode;
}

/**
 * Photos over the whole screen with the price and «Купити» under them: Clarity showed buyers spend their taps
 * flipping these photos, so the decision is made here, not back on the page.
 */
export const PhotoViewer = ({ images, alt, initialIndex, onClose, footer }: PhotoViewerProps) => {
  const { index, back, zoomed, show, step, toggleZoom } = usePhotoStepper(images.length, initialIndex);
  const several = images.length > 1;

  useEffect(() => {
    trackEvent("photo_viewer_open", { photos: images.length });
  }, [images.length]);

  const flipByKey = (event: KeyboardEvent<HTMLDivElement>) => {
    // Keys typed in a sheet opened from the footer bubble here through the React tree; they are not ours.
    if (!event.currentTarget.contains(event.target as Node)) return;
    const delta = keyStep(event.key);
    if (delta && several) step(delta);
  };

  return (
    <DialogPrimitive.Root open onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onKeyDown={flipByKey}
          className={`${VIEWER_SURFACE} flex flex-col outline-none`}
        >
          <DialogPrimitive.Title className="sr-only">{alt}</DialogPrimitive.Title>
          <ViewerTopBar position={index + 1} total={images.length} onClose={onClose} />
          <ViewerStage
            url={images[index].url}
            alt={alt}
            back={back}
            zoomed={zoomed}
            canStep={several}
            onStep={step}
            onToggleZoom={toggleZoom}
          />
          {several && <ViewerThumbs images={images} active={index} onSelect={show} />}
          {footer && (
            <div className="shrink-0 bg-[#FFFDFD] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
              <div className="mx-auto max-w-xl">{footer}</div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};
