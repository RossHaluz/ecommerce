"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CityField } from "@/features/nova-poshta/ui/city-field";
import type { ChosenCity } from "../model/chosen-city";
import { CityChips } from "./city-chips";

const INPUT_ID = "city-picker-input";

interface CityPickerPanelProps {
  current: ChosenCity | null;
  onPick: (city: ChosenCity) => void;
}

/** Будь-яке місто — пошуком Нової пошти, найчастіші — одним дотиком. */
export const CityPickerPanel = ({ current, onPick }: CityPickerPanelProps) => {
  const t = useTranslations("city");
  const [text, setText] = useState("");

  return (
    // Телефон: під час пошуку аркуш росте, інакше підказки під полем пішли б за край екрана.
    <div className={cn("flex flex-col gap-4", text && "max-lg:min-h-[70dvh]")}>
      <div className="flex items-start gap-2">
        <div className="flex flex-1 flex-col gap-1.5">
          <Dialog.Title className="m-0 text-[22px] font-extrabold leading-7">{t("title")}</Dialog.Title>
          <Dialog.Description className="m-0 text-sm leading-[21px] text-[#6B6B6B]">{t("lead")}</Dialog.Description>
        </div>
        <Dialog.Close
          aria-label={t("close")}
          className="-mr-3 -mt-3 flex size-11 shrink-0 items-center justify-center rounded-full text-[#6B6B6B] hover:bg-[#F2F2F2]"
        >
          <X size={18} strokeWidth={2.2} aria-hidden />
        </Dialog.Close>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={INPUT_ID} className="text-[13px] text-[#6B6B6B]">
          {t("label")}
        </label>
        <CityField
          id={INPUT_ID}
          value={text}
          onType={setText}
          onPick={onPick}
          className="h-12 w-full rounded-[10px] border-[1.5px] border-[#CFCFCF] px-3.5 text-base text-[#2E2E2E] outline-none focus:border-[#2E2E2E]"
        />
      </div>
      <CityChips current={current} onPick={onPick} label={t("popular")} />
    </div>
  );
};
