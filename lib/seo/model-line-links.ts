import type { LinkChip } from "@/components/seo/link-chips";
import type { Model } from "@/lib/types";
import { formatModelName } from "./format-model-name";

interface ModelLineLinks {
  /** Назва ряду для заголовка блоку: «Q7». */
  lineName: string;
  links: LinkChip[];
}

/**
 * Перелінковка ряду: сторінка /q7 веде на кожне покоління, а покоління — назад на /q7.
 * Так вага сторінок поколінь збирається на сторінці ряду, за яку змагаємося в пошуку.
 */
export function modelLineLinks(
  model: Pick<Model, "name" | "generations" | "family">,
  familyLinkLabel: (lineName: string) => string,
): ModelLineLinks | null {
  if (model.generations?.length) {
    return {
      lineName: model.name,
      links: model.generations.map((generation) => ({ href: `/${generation.modelName}`, label: formatModelName(generation.name) })),
    };
  }
  if (model.family) {
    return { lineName: model.family.name, links: [{ href: `/${model.family.modelName}`, label: familyLinkLabel(model.family.name) }] };
  }
  return null;
}
