import { brandedModelName } from "@/lib/seo/model-brand";
import { productTitle } from "./product-heading";
import { orderedCategories, type ProductBreadcrumbsSource } from "./product-breadcrumbs";
import { isInStock } from "./is-in-stock";
import { CATEGORY_RU_NAMES } from "./category-ru-names";

export interface ProductPassportSource {
  title: string;
  catalog_number?: string | null;
  condition?: "used" | "new";
  quantity: number;
  isArchived?: boolean;
  categories?: ProductBreadcrumbsSource["categories"];
  models?: { model?: { name?: string } | null }[];
}

/** Перекладач простору `product.passport`; параметром — щоб текст складався і на сервері, і в тесті. */
export type PassportTranslate = (key: string, values?: Record<string, string>) => string;

/** Більше трьох моделей роблять речення нечитабельним — решта видно в «Підходить до». */
const MAX_MODELS = 3;

const NO_OE = "none";

const modelNames = (product: ProductPassportSource) =>
  (product.models ?? []).map((item) => item.model?.name).filter((name): name is string => Boolean(name));

// Роки в дужках у пошуковій фразі не пишуть: «фара Audi Q8», а не «… Q8 (2018–2023)».
const withoutYears = (name: string) => name.replace(/\s*\([^)]*\)$/, "");

const stockKey = (product: ProductPassportSource) =>
  product.isArchived ? "sold" : isInStock(product.quantity) ? "inStock" : "onOrder";

/** Російські фрази, якими шукають цю деталь (варіант Б): категорія + модель, і OE-номер. */
const russianPhrases = (product: ProductPassportSource, oe: string) => {
  const leaf = orderedCategories(product.categories).at(-1);
  const category = leaf ? CATEGORY_RU_NAMES[leaf.category_name] : undefined;
  const firstModel = modelNames(product)[0];
  const phrases = [
    category && firstModel && `${category} ${withoutYears(brandedModelName(firstModel))}${product.condition === "used" ? " б/у" : ""}`,
    oe,
  ];
  return phrases.filter((phrase): phrase is string => Boolean(phrase));
};

/**
 * Опис картки з даних товару: що це, для яких моделей, новий чи вживаний, OE-номер, наявність і як перевірити
 * сумісність. 98% товарів не мають ручного опису, а без тексту Google не бере картку в індекс.
 */
export function buildProductPassport(
  product: ProductPassportSource,
  t: PassportTranslate,
  { withRussianPhrases }: { withRussianPhrases: boolean },
): string[] {
  const oe = (product.catalog_number ?? "").replace(/\s+/g, " ").trim();
  const names = modelNames(product);
  const listed = names.slice(0, MAX_MODELS).map(brandedModelName).join(", ");
  const models = !names.length ? "Audi" : names.length > MAX_MODELS ? `${listed} ${t("otherModels")}` : listed;
  const oeValue = oe || NO_OE;

  const paragraphs = [
    t("intro", { name: productTitle(product.title), models, condition: product.condition ?? "unknown", oe: oeValue }),
    t(stockKey(product)),
    t("check", { oe: oeValue }),
  ];

  const phrases = withRussianPhrases ? russianPhrases(product, oe) : [];
  if (phrases.length) paragraphs.push(t("alsoSearched", { phrases: phrases.map((phrase) => `«${phrase}»`).join(", ") }));
  return paragraphs;
}
