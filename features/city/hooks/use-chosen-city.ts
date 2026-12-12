"use client";

import { useMemo, useSyncExternalStore } from "react";
import { parseChosenCity, type ChosenCity } from "../model/chosen-city";
import { readStoredCity, subscribeToCity } from "../model/city-store";

// На сервері міста немає: перший рендер у браузері збігається з HTML, місто з'являється одразу після.
const noCityOnServer = () => null;

/** Місто покупця; всі місця, що його показують, оновлюються разом, коли його змінюють. */
export const useChosenCity = (): ChosenCity | null => {
  const stored = useSyncExternalStore(subscribeToCity, readStoredCity, noCityOnServer);
  return useMemo(() => parseChosenCity(stored), [stored]);
};
