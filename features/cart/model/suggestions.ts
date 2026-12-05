import type { Product } from "@/lib/types";

interface CartLineLike {
  id: string;
  product_name?: string;
  models?: { model?: { modelName?: string } }[];
}

/** Від чого рахувати «схожі»: останній покладений — те, про що людина думає зараз. */
export const lastAddedSlug = (items: CartLineLike[] | undefined): string | null => items?.at(-1)?.product_name || null;

/** Під чию машину підбирати: перша модель першого товару кошика, що її має. */
export const suggestionModel = (items: CartLineLike[] | undefined): string | null => {
  for (const item of items ?? []) {
    const modelName = item.models?.find((link) => link.model?.modelName)?.model?.modelName;
    if (modelName) return modelName;
  }
  return null;
};

/**
 * Без того, що вже в кошику, і без повторів: «купіть ще раз те саме» — не порада.
 * Без ціни — теж: «+» поклав би рядок за 0 ₴ прямо в замовлення.
 */
export const pickSuggestions = (products: Product[] | undefined, items: CartLineLike[] | undefined): Product[] => {
  const seen = new Set((items ?? []).map((item) => item.id));
  return (products ?? []).filter((product) => {
    if (!(Number(product.price) > 0) || seen.has(product.id)) return false;
    seen.add(product.id);
    return true;
  });
};

/**
 * Спершу схожі на останній покладений (там пара: ліва фара до правої), далі інші деталі під ту саму машину.
 * Схожі для інших моделей відкидаємо: на сторінці товару вони — запасний варіант, а в кошику машина вже обрана.
 */
export const mergeSuggestions = (
  similar: Product[] | undefined,
  byModel: Product[] | undefined,
  items: CartLineLike[] | undefined
): Product[] => {
  const modelName = suggestionModel(items);
  const fitsCar = (product: Product) => !modelName || product.models?.some((link) => link.model?.modelName === modelName);
  return pickSuggestions([...(similar ?? []).filter(fitsCar), ...(byModel ?? [])], items);
};
