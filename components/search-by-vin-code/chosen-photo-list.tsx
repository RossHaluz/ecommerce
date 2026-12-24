"use client";

import { useTranslations } from "next-intl";
import { X } from "lucide-react";

interface ChosenPhotoListProps {
  files: File[];
  onRemove: (index: number) => void;
}

/** Вибрані фото поіменно: фото тепер додаються, тож помилково вибране мусить мати як прибратися. */
export const ChosenPhotoList = ({ files, onRemove }: ChosenPhotoListProps) => {
  const t = useTranslations("vin");
  if (files.length === 0) return null;

  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {files.map((file, index) => (
        <li
          key={`${file.name}-${file.size}-${file.lastModified}`}
          className="flex min-w-0 max-w-full items-center rounded-lg bg-[#F2F2F2] pl-3 text-[13px] font-normal text-[#2E2E2E]"
        >
          <span className="truncate">{file.name}</span>
          <button
            type="button"
            onClick={() => onRemove(index)}
            aria-label={t("filesRemove", { name: file.name })}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-[#484848] hover:text-[#C0092A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C0092A]"
          >
            <X size={16} aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
};
