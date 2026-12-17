"use client";

import { useDispatch } from "react-redux";
import { useHydratedSelector } from "@/hooks/use-hydrated-selector";
import { selectMyCar, selectMyCarRehydrated } from "@/redux/my-car/selectors";
import { rememberCar } from "@/redux/my-car/slice";
import type { Model } from "@/lib/types";

/** Машина покупця з минулих візитів. Запам'ятати — без переходу: на сторінці товару людина лишається біля «Купити». */
export const useMyCar = () => {
  const dispatch = useDispatch();

  return {
    car: useHydratedSelector(selectMyCar),
    // Той самий шлюз монтування, що й у car: інакше «відновлено» настає раніше, ніж car перестає бути початковим null.
    restored: useHydratedSelector(selectMyCarRehydrated),
    remember: (model: Pick<Model, "modelName" | "name">) => {
      dispatch(rememberCar({ modelName: model.modelName, name: model.name }));
    },
  };
};
