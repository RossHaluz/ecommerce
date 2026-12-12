"use client";

import { useTranslations } from "next-intl";
import { useController, useFormContext } from "react-hook-form";
import { CHECKOUT_DELIVERY_METHODS, type CheckoutDeliveryMethod } from "@/entities/order/model/order-options";
import type { CheckoutValues } from "../../model/checkout-schema";
import { SectionCard } from "../section-card";
import { OptionCard } from "../option-card";
import { DeliveryFields } from "./delivery-fields";
import { useCityPrefill } from "./use-city-prefill";

export const DeliverySection = ({ step }: { step: number }) => {
  const t = useTranslations("checkout");
  const { control, clearErrors } = useFormContext<CheckoutValues>();
  const { field } = useController({ control, name: "deliveryMethod" });
  // Тут, а не в полі міста: effect батька йде після дітей, тож поле відділення вже стежить за ref_city.
  useCityPrefill();

  const select = (method: string) => {
    field.onChange(method as CheckoutDeliveryMethod);
    // Помилки полів іншого способу доставки вже не стосуються.
    clearErrors(["city", "separation", "address"]);
  };

  return (
    <SectionCard step={step} title={t("stepDelivery")}>
      <div role="radiogroup" aria-label={t("stepDelivery")} className="flex flex-col gap-2">
        {CHECKOUT_DELIVERY_METHODS.map((method) => (
          <OptionCard
            key={method}
            name="deliveryMethod"
            value={method}
            checked={field.value === method}
            onSelect={select}
            title={t(`delivery.${method}.title`)}
            description={t(`delivery.${method}.description`)}
          />
        ))}
      </div>
      <DeliveryFields method={field.value} />
    </SectionCard>
  );
};
