import type { Model } from "@/lib/types";

type Car = Pick<Model, "modelName" | "name">;

interface ModelRef {
  model?: { modelName?: string } | null;
}

export type FitVerdict = { state: "choose" } | { state: "fits" | "other"; car: Car };

/**
 * Відповідь на «чи підійде до моєї»; null — у товару немає списку моделей, порівнювати нема з чим.
 * «other» — лише «немає в списку»: список ведуть вручну, тож це привід перевірити за VIN, а не вирок.
 */
export const fitVerdict = (models: readonly ModelRef[], car: Car | null | undefined): FitVerdict | null => {
  const listed = models.map((link) => link.model?.modelName).filter(Boolean);
  if (!listed.length) return null;
  if (!car) return { state: "choose" };
  return { state: listed.includes(car.modelName) ? "fits" : "other", car };
};
