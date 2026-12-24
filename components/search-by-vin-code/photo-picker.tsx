"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Camera } from "lucide-react";
import { LEAD_PHOTO_TYPES, MAX_LEAD_PHOTOS, addLeadPhotos } from "@/features/leads/lead-photo-limits";
import { ChosenPhotoList } from "./chosen-photo-list";

interface PhotoPickerProps {
  files: File[];
  onChange: (files: File[]) => void;
}

/** Своя кнопка замість системного поля: браузер підписував його англійською («Choose files / No file chosen»). */
export const PhotoPicker = ({ files, onChange }: PhotoPickerProps) => {
  const t = useTranslations("vin");
  const [skipped, setSkipped] = useState(0);

  const pick = (input: HTMLInputElement) => {
    const picked = addLeadPhotos(files, input.files ? Array.from(input.files) : []);
    // Інакше повторний вибір того самого файлу (після «прибрати») не дає події change.
    input.value = "";
    setSkipped(picked.skipped);
    onChange(picked.kept);
  };

  return (
    <div className="flex flex-col gap-1 text-sm font-medium text-[#484848]">
      {t("filesLabel")}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#CFCFCF] bg-white px-4 text-[15px] font-bold text-[#2E2E2E] focus-within:ring-2 focus-within:ring-[#C0092A]">
          <Camera size={18} aria-hidden />
          {t("filesAdd")}
          <input
            type="file"
            accept={LEAD_PHOTO_TYPES.join(",")}
            multiple
            className="sr-only"
            onChange={(event) => pick(event.target)}
          />
        </label>
      </div>
      <ChosenPhotoList files={files} onRemove={(index) => onChange(files.filter((_, i) => i !== index))} />
      <span className="text-xs font-normal text-[#6B6B6B]">{t("filesHint", { max: MAX_LEAD_PHOTOS })}</span>
      {skipped > 0 && (
        <span role="status" className="text-xs text-red-600">
          {t("filesSkipped", { count: skipped })}
        </span>
      )}
    </div>
  );
};
