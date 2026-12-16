"use client";

import { useState } from "react";
import { ModelPickerSheet } from "@/features/car-model/components/model-picker-sheet";
import { useMyCar } from "@/features/car-model/hooks/use-my-car";
import { fitVerdict } from "@/entities/product/model/fit-verdict";
import type { Product } from "@/lib/types";
import { FitChooseCar } from "./fit-choose-car";
import { FitYes } from "./fit-yes";
import { FitNo } from "./fit-no";

interface MyCarFitProps {
  models: Product["models"];
  categories: Product["categories"];
}

/** «Чи підійде до моєї?» — головний страх перед покупкою: відповідаємо біля ціни, машину обирають тут же, не йдучи з товару. */
export const MyCarFit = ({ models, categories }: MyCarFitProps) => {
  const { car, remember } = useMyCar();
  const [picking, setPicking] = useState(false);
  const fit = fitVerdict(models, car);
  if (!fit) return null;

  const openPicker = () => setPicking(true);

  return (
    <>
      <div aria-live="polite" data-testid="my-car-fit">
        {fit.state === "choose" && <FitChooseCar onChoose={openPicker} />}
        {fit.state === "fits" && <FitYes car={fit.car.name} onChange={openPicker} />}
        {fit.state === "other" && <FitNo car={fit.car} categories={categories} onChange={openPicker} />}
      </div>
      <ModelPickerSheet open={picking} onOpenChange={setPicking} selectedModelName={car?.modelName} onChoose={remember} />
    </>
  );
};
