import type { ModelLineSlugs } from "@/lib/types";
import type { CatalogPlacement } from "./catalog-paths";

/**
 * Товар покоління показується й на сторінці його ряду (/q7, /categories/bampera/q7) —
 * тож для sitemap дописуємо ряд до його моделей, і шляхи рядів беруться з тих самих товарів.
 */
export function placeInModelLines<T extends CatalogPlacement>(products: T[], lines: ModelLineSlugs[]): T[] {
  const lineOf = new Map(lines.flatMap((line) => line.generations.map((generation) => [generation.modelName, line.modelName] as const)));

  return products.map((product) => {
    const own = product.models.map((item) => lineOf.get(item.model?.modelName ?? "")).filter((slug): slug is string => Boolean(slug));
    if (!own.length) return product;
    const lineSlugs = own.filter((slug, index) => own.indexOf(slug) === index);
    return { ...product, models: [...product.models, ...lineSlugs.map((modelName) => ({ model: { modelName } }))] };
  });
}
