import type { ChosenCity } from "./chosen-city";

interface CityFieldValues {
  city: string;
  ref_city: string;
}

/** Обране місто йде лише в порожнє поле: те, що людина вже ввела в оформленні, не перезаписуємо. */
export const cityPrefill = (current: CityFieldValues, chosen: ChosenCity | null): CityFieldValues | null =>
  chosen && !current.ref_city && !current.city.trim() ? { city: chosen.label, ref_city: chosen.ref } : null;
