"use client";

import { useSyncExternalStore } from "react";
import { useStore } from "react-redux";
import { initialState, type RootState } from "@/redux/store";

/**
 * Для стану, що відновлюється з localStorage (кошик, валюта, вигляд списку):
 * сервер його не бачить, тож гідратація мусить брати початковий стан,
 * інакше розмітка розходиться з SSR (React #418) і React перемальовує корінь.
 * Серверний знімок замість useMounted: той перемальовував кожну картку списку після
 * гідратації одним довгим завданням (TBT), а тут React перемальовує лише там, де значення інше.
 * Селектор мусить повертати поле стану, а не новий масив чи об'єкт.
 */
export function useHydratedSelector<T>(selector: (state: RootState) => T): T {
  const store = useStore<RootState>();
  return useSyncExternalStore(
    store.subscribe,
    () => selector(store.getState()),
    () => selector(initialState),
  );
}
