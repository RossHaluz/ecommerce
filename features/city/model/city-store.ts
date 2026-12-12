import type { ChosenCity } from "./chosen-city";

const STORAGE_KEY = "chosenCity";
// Шапка, картка товару й оформлення читають місто кожен сам; подія тримає їх в одному стані.
const CITY_CHANGED = "audiparts:city-changed";
const PICKER_OPENED = "audiparts:city-picker-open";

/** Сирий рядок, а не об'єкт: useSyncExternalStore порівнює знімки за посиланням. */
export const readStoredCity = (): string | null => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export const chooseCity = (city: ChosenCity) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
  } catch {
    // Приватний режим: місто діятиме до перезавантаження сторінки лише там, де його вже показали.
  }
  window.dispatchEvent(new Event(CITY_CHANGED));
};

export const subscribeToCity = (onChange: () => void) => {
  window.addEventListener(CITY_CHANGED, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CITY_CHANGED, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export const openCityPicker = () => window.dispatchEvent(new Event(PICKER_OPENED));

export const onCityPickerOpen = (open: () => void) => {
  window.addEventListener(PICKER_OPENED, open);
  return () => window.removeEventListener(PICKER_OPENED, open);
};
