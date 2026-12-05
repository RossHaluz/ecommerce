"use client";

import { useTranslations } from "next-intl";
import { Camera } from "lucide-react";

interface PhotoPickerProps {
  files: File[];
  onChange: (files: File[]) => void;
}

/** Своя кнопка замість системного поля: браузер підписував його англійською («Choose files / No file chosen»). */
export const PhotoPicker = ({ files, onChange }: PhotoPickerProps) => {
  const t = useTranslations("vin");
  return (
    <div className="flex flex-col gap-1 text-sm font-medium text-[#484848]">
      {t("filesLabel")}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#CFCFCF] bg-white px-4 text-[15px] font-bold text-[#2E2E2E] focus-within:ring-2 focus-within:ring-[#C0092A]">
          <Camera size={18} aria-hidden />
          {t("filesAdd")}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(event) => onChange(event.target.files ? Array.from(event.target.files) : [])}
          />
        </label>
        {files.length > 0 && <span className="text-[#6B6B6B]">{t("filesChosen", { count: files.length })}</span>}
      </div>
    </div>
  );
};
