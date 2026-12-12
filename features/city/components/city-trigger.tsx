"use client";

import { useTranslations } from "next-intl";
import { ChevronDown, MapPin } from "lucide-react";
import { useChosenCity } from "../hooks/use-chosen-city";
import { openCityPicker } from "../model/city-store";

export const CityTrigger = () => {
  const t = useTranslations("city");
  const city = useChosenCity();

  return (
    <button
      type="button"
      onClick={openCityPicker}
      aria-haspopup="dialog"
      className="flex h-9 shrink-0 items-center gap-1.5 font-bold text-white"
    >
      <MapPin size={16} aria-hidden />
      <span className="underline underline-offset-2">{city?.name ?? t("choose")}</span>
      <ChevronDown size={14} strokeWidth={2.4} aria-hidden />
    </button>
  );
};
