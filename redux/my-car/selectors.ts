import type { MyCar } from "./slice";

interface MyCarSlice {
  myCar: { car: MyCar | null; _persist?: { rehydrated: boolean } };
}

export const selectMyCar = (state: MyCarSlice) => state.myCar.car;

/** Без PersistGate машина під'їжджає з localStorage асинхронно: до того порожній `car` ще не означає «машини немає». */
export const selectMyCarRehydrated = (state: MyCarSlice) => Boolean(state.myCar._persist?.rehydrated);
