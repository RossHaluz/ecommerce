"use client";

import { useTranslations } from "next-intl";
import { ChevronDown, MapPin } from "lucide-react";
import { useChosenCity } from "../hooks/use-chosen-city";
import { openCityPicker } from "../model/city-store";

/** Телефон: на комп'ютері місто живе у верхній смужці, тут під шапкою; висота стала, тож нічого не стрибає. */
export const CityMobileBar = () => {
  const t = useTranslations("city");
  const city = useChosenCity();

  return (
    <button
      type="button"
      onClick={openCityPicker}
      aria-haspopup="dialog"
      className="flex h-11 w-full items-center gap-1.5 bg-[#2E2E2E] px-4 text-sm text-[#E4E4E4] lg:hidden"
    >
      <MapPin size={16} className="shrink-0" aria-hidden />
      <span className="truncate">
        {city ? (
          t.rich("deliveryTo", { city: city.name, b: (chunks) => <b className="text-white underline">{chunks}</b> })
        ) : (
          <b className="text-white underline">{t("chooseForDelivery")}</b>
        )}
      </span>
      <ChevronDown size={14} strokeWidth={2.4} className="shrink-0" aria-hidden />
    </button>
  );
};
