import type { CityOption } from "@/features/nova-poshta/model/np-options";

/** Місто покупця — запис Нової пошти з ref, тож в оформленні одразу шукаються його відділення. */
export type ChosenCity = CityOption;

const filled = (value: unknown): value is string => typeof value === "string" && value.trim().length > 0;

/** Що б не лежало в localStorage — повне місто або нічого: місто без ref зламало б пошук відділень. */
export const parseChosenCity = (stored: string | null): ChosenCity | null => {
  try {
    const value: unknown = JSON.parse(stored ?? "null");
    if (!value || typeof value !== "object") return null;
    const { ref, label, name } = value as Record<string, unknown>;
    return filled(ref) && filled(label) && filled(name) ? { ref, label, name } : null;
  } catch {
    return null;
  }
};
