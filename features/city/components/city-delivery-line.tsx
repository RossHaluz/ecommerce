"use client";

import { useTranslations } from "next-intl";
import { useChosenCity } from "../hooks/use-chosen-city";
import { openCityPicker } from "../model/city-store";

const ACTION = "ml-1.5 text-left font-bold text-[#C0092A] underline underline-offset-2 hover:text-[#9A0721]";

/** Рядок доставки на картці товару: в обране місто або, поки його немає, «по всій Україні» з пропозицією вказати. */
export const CityDeliveryLine = () => {
  const t = useTranslations("city");
  const advantages = useTranslations("advantages");
  const city = useChosenCity();

  return (
    <span>
      {city ? t("deliveryLine", { city: city.name }) : advantages("deliveryUkraine")}
      <button type="button" onClick={openCityPicker} aria-haspopup="dialog" className={ACTION}>
        {city ? t("change") : t("specify")}
      </button>
    </span>
  );
};
