import { isAudiModel, namesOtherMake } from "@/lib/seo/model-brand";
import { isOriginalPart } from "./is-original-part";

export interface PartBrandSource {
  title: string;
  models?: { model?: { name?: string } | null }[];
}

/**
 * Марка деталі для розмітки й фіду, або undefined, коли стверджувати її нічим. Google звіряє brand з mpn:
 * неоригінальна деталь не «Audi», деталь лише до Touareg теж, а без моделей магазин Audi (власник, 2026-10-01) —
 * якщо назва не називає іншу марку («стартер ford»: 30 таких у фіді 2026-12-21 мали brand Audi).
 */
export const partBrand = ({ title, models = [] }: PartBrandSource): "Audi" | undefined => {
  if (!isOriginalPart(title)) return undefined;
  const names = models.map((item) => item.model?.name).filter((name): name is string => Boolean(name));
  if (names.length) return names.some(isAudiModel) ? "Audi" : undefined;
  return namesOtherMake(title) ? undefined : "Audi";
};
