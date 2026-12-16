"use client";

import { useEffect, useRef } from "react";
import { ThumbButton } from "../thumb-button";

interface ViewerThumbsProps {
  images: { id: string; url: string }[];
  active: number;
  onSelect: (index: number) => void;
}

/** A row under the photo; the current one is kept in sight when the arrows flip past the edge of a phone screen. */
export const ViewerThumbs = ({ images, active, onSelect }: ViewerThumbsProps) => {
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [active]);

  return (
    // Auto margins centre a short row and fall to 0 on a long one, so its start stays scrollable.
    <div className="flex shrink-0 gap-1.5 overflow-x-auto px-3 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {images.map((image, index) => (
        <ThumbButton
          key={image.id}
          ref={index === active ? activeRef : undefined}
          url={image.url}
          number={index + 1}
          current={index === active}
          onSelect={() => onSelect(index)}
          className={`h-11 w-14 border-2 first:ml-auto last:mr-auto ${index === active ? "border-white" : "border-transparent opacity-60"}`}
        />
      ))}
    </div>
  );
};
