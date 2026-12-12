"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useChosenCity } from "../hooks/use-chosen-city";
import { chooseCity, onCityPickerOpen } from "../model/city-store";
import type { ChosenCity } from "../model/chosen-city";
import { CityPickerPanel } from "./city-picker-panel";

/**
 * Одне вікно на весь сайт: шапка, картка товару й смужка на телефоні лише просять його відкритись.
 * Комп'ютер — під кнопкою міста зліва вгорі; телефон — аркуш знизу.
 */
export const CityPicker = () => {
  const [open, setOpen] = useState(false);
  const current = useChosenCity();

  useEffect(() => onCityPickerOpen(() => setOpen(true)), []);

  const pick = (city: ChosenCity) => {
    chooseCity(city);
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[110] bg-[rgba(20,20,20,0.45)] lg:bg-transparent" />
        <Dialog.Content className="fixed inset-x-0 bottom-0 z-[110] rounded-t-[20px] bg-white px-4 pb-6 pt-5 text-[#2E2E2E] outline-none lg:bottom-auto lg:left-8 lg:right-auto lg:top-11 lg:w-[440px] lg:rounded-[14px] lg:p-6 lg:shadow-[0_12px_40px_rgba(17,17,17,0.25)]">
          <CityPickerPanel current={current} onPick={pick} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
