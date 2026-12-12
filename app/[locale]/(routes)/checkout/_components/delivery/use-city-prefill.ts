"use client";

import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { cityPrefill, useChosenCity } from "@/features/city";
import type { CheckoutValues } from "../../model/checkout-schema";

/** Місто, обране в шапці чи на картці, — одразу в оформлення. Лише раз: стерте поле не повинно заповнюватись знову. */
export const useCityPrefill = () => {
  const chosen = useChosenCity();
  const { getValues, setValue } = useFormContext<CheckoutValues>();
  const done = useRef(false);

  useEffect(() => {
    if (done.current || !chosen) return;
    done.current = true;
    const prefill = cityPrefill({ city: getValues("city"), ref_city: getValues("ref_city") }, chosen);
    if (!prefill) return;
    setValue("city", prefill.city);
    setValue("ref_city", prefill.ref_city);
  }, [chosen, getValues, setValue]);
};
