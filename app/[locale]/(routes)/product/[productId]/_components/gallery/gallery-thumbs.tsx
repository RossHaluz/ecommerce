"use client";

import { ThumbButton } from "./thumb-button";

interface GalleryThumbsProps {
  images: { id: string; url: string }[];
  active: number;
  onSelect: (index: number) => void;
}

/** Мініатюри: рядком під фото на телефоні, колонкою зліва на комп'ютері. Звичайні кнопки — без другого Swiper. */
export const GalleryThumbs = ({ images, active, onSelect }: GalleryThumbsProps) => (
  <div className="flex gap-2 overflow-x-auto px-4 pb-1 lg:max-h-[520px] lg:flex-col lg:overflow-y-auto lg:overflow-x-visible lg:px-0 lg:pb-0">
    {images.map((image, index) => (
      <ThumbButton
        key={image.id}
        url={image.url}
        number={index + 1}
        current={index === active}
        onSelect={() => onSelect(index)}
        className={`h-12 w-16 lg:h-[60px] lg:w-20 ${index === active ? "border-2 border-[#C0092A]" : "border border-[#DDDDDD]"}`}
      />
    ))}
  </div>
);
