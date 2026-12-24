import { brandedModelName, namesOtherMake } from "@/lib/seo/model-brand";
import { withoutYears } from "@/lib/seo/russian-search-phrases";
import { productTitle } from "./product-heading";
import { orderedCategories, type ProductBreadcrumbsSource } from "./product-breadcrumbs";
import { isInStock } from "./is-in-stock";
import { isOriginalPart } from "./is-original-part";
import { realOeNumber } from "./oe-number";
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

export type StockState = "inStock" | "onOrder" | "sold";

/** Опис картки частинами: кожну сторінка показує по-своєму (іконка наявності, чипи фраз). */
export interface ProductPassport {
  intro: string;
  stock: { state: StockState; text: string };
  check: string;
  /** Російські фрази, якими шукають деталь; порожньо на польській сторінці. */
  searchPhrases: string[];
}

/** Перекладач простору `product.passport`; параметром — щоб текст складався і на сервері, і в тесті. */
export type PassportTranslate = (key: string, values?: Record<string, string>) => string;

/** Більше трьох моделей роблять речення нечитабельним — решта видно в «Підходить до». */
const MAX_MODELS = 3;

// The ICU `select` value for "nothing to show", shared by the OE number and the model list.
const NONE = "none";

const modelNames = (product: ProductPassportSource) =>
  (product.models ?? []).map((item) => item.model?.name).filter((name): name is string => Boolean(name));

// A part without models falls back to «Audi» — unless its name says it is for another make («стартер ford»).
const modelsText = (product: ProductPassportSource, names: string[], t: PassportTranslate) => {
  if (!names.length) return namesOtherMake(product.title) ? NONE : "Audi";
  const listed = names.slice(0, MAX_MODELS).map(brandedModelName).join(", ");
  return names.length > MAX_MODELS ? `${listed} ${t("otherModels")}` : listed;
};

const stockState = (product: ProductPassportSource): StockState =>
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
): ProductPassport {
  const oe = realOeNumber(product.catalog_number);
  const models = modelsText(product, modelNames(product), t);
  const oeValue = oe || NONE;
  const state = stockState(product);
  const introKey = isOriginalPart(product.title) ? "introOriginal" : "introNonOriginal";

  return {
    intro: t(introKey, { name: productTitle(product.title), models, condition: product.condition ?? "unknown", oe: oeValue }),
    stock: { state, text: t(state) },
    check: t("check", { oe: oeValue }),
    searchPhrases: withRussianPhrases ? russianPhrases(product, oe) : [],
  };
}

// Примітка менеджера — HTML з адмінки; у розмітку йде лише текст.
const plainText = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

/** Той самий опис одним текстом для розмітки Google: примітка менеджера (якщо є) і опис з даних. */
export const passportText = ({ intro, stock, check }: ProductPassport, sellerNote?: string | null) =>
  [plainText(sellerNote ?? ""), intro, stock.text, check].filter(Boolean).join(" ");
