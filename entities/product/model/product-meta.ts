import { formatUah } from "@/lib/format/price";
import { formatModelName } from "@/lib/seo/format-model-name";
import { isAudiModel, namesOtherMake } from "@/lib/seo/model-brand";
import { isInStock } from "./is-in-stock";
import { isOriginalPart } from "./is-original-part";
import { realOeNumber } from "./oe-number";
import { titleNamesModel } from "./title-names-model";
import { productName, productTitle } from "./product-heading";
import { hideSoldPageFromGoogle, type SoldPageSource } from "./sold-page-indexing";

export interface ProductMetaSource extends SoldPageSource {
  title: string;
  catalog_number?: string | null;
  quantity: number;
  models?: { model?: { name?: string } | null }[];
  /** Shop-rate UAH price, the same figure the Offer JSON-LD carries; absent when the bank rate is down. */
  priceUah?: number | null;
}

/** Більше двох моделей роздуває заголовок, а Google однаково його обріже. */
const MAX_TITLE_MODELS = 2;

const tidy = (text: string) => text.replace(/\s+/g, " ").trim();

// Audi першими: заголовок обрізаємо до двох моделей, і чужа марка не має витіснити Audi.
const modelNames = (product: ProductMetaSource) => {
  const names = (product.models ?? []).map((item) => item.model?.name).filter((name): name is string => Boolean(name));
  return [...names.filter(isAudiModel), ...names.filter((name) => !isAudiModel(name))];
};

// «Audi (Ауді)» — перед моделями Audi або коли моделей немає (магазин Audi); Touareg чи Skoda — без нього.
const forModels = (names: string[]) => {
  const audi = names.filter(isAudiModel).map(formatModelName);
  const other = names.filter((name) => !isAudiModel(name)).map(formatModelName);
  const audiPart = audi.length || !other.length ? [`Audi (Ауді) ${audi.join(", ")}`] : [];
  return tidy([...audiPart, ...other].join(", "));
};

// A model the manager already wrote into the name is not repeated; when that was every model, nothing is added,
// or a Jeep part would get the shop-wide «Audi (Ауді)». Neither does a part without models named «стартер ford».
const forModelsNotInTitle = (title: string, names: string[]) => {
  if (!names.length && namesOtherMake(title)) return "";
  const missing = names.filter((name) => !titleNamesModel(title, name));
  return names.length && !missing.length ? "" : forModels(missing);
};

/**
 * OE-номер іде першим: за ним шукають найчастіше, а кінець довгого
 * заголовка Google обрізає.
 */
export function buildProductMeta(product: ProductMetaSource, now: Date = new Date()) {
  const name = tidy(product.title);
  const oe = realOeNumber(product.catalog_number);
  const models = modelNames(product);
  const titleModels = forModelsNotInTitle(name, models.slice(0, MAX_TITLE_MODELS));
  const descriptionModels = forModelsNotInTitle(name, models);
  const details = `${oe ? ` ${oe}` : ""}${descriptionModels && ` для ${descriptionModels}`}`;

  return {
    // Продану сторінку 60 днів лишаємо в пошуку (позиції + схожі в наявності), далі — лише для старих посилань.
    // Завжди явно: інакше /pl-товар успадкує noindex з layout, а його canonical веде на українську сторінку.
    robots: { index: !hideSoldPageFromGoogle(product, now), follow: true },
    title: tidy(`${oe ? `${oe} — ` : ""}${productTitle(name)} ${titleModels} | Audiparts`),
    description: product.isArchived
      ? soldDescription(`${productTitle(name)}${details}`)
      : availableDescription(`${productName(name)}${details}`, product),
  };
}

const availableDescription = (part: string, product: ProductMetaSource) => {
  const stock = isInStock(product.quantity) ? "В наявності" : "Під замовлення";
  // Part-number searches land at positions 4–10 with ~2% CTR (GSC, 2026-12): rivals' snippets show a price, ours did not.
  const price = product.priceUah ? `, ціна ${formatUah(product.priceUah)}` : "";
  const origin = isOriginalPart(product.title) ? "Оригінальна" : "Неоригінальна";
  return `Купити ${part}. ${stock}${price}. ${origin} запчастина, доставка Новою поштою по всій Україні за 2–3 дні.`;
};

// «Купити … Продано.» сам собі суперечив, і пошук за OE-номером (поз. 4–5) не давав кліків; підбір за VIN є завжди.
const soldDescription = (part: string) =>
  `${part} — продано. Підберемо таку саму або сумісну деталь за OE-номером чи VIN безкоштовно, доставка Новою поштою по всій Україні за 2–3 дні.`;
