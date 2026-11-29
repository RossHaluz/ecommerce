import { isAudiModel } from "@/lib/seo/model-brand";

/** Деталь лише для Touareg чи Cayenne — не «Audi»; без моделей — магазин Audi (підтверджено власником 2026-10-01). */
export const isAudiPart = (models: { model?: { name?: string } | null }[] = []) => {
  const names = models.map((item) => item.model?.name).filter((name): name is string => Boolean(name));
  return names.length === 0 || names.some(isAudiModel);
};
