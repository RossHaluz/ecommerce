import { usdToUah } from "@/lib/format/price";
import { isAudiModel } from "@/lib/seo/model-brand";
import { isInStock } from "./is-in-stock";
import { productImageUrl } from "./product-image-url";
import { MERCHANT_RETURN_POLICY } from "./merchant-return-policy";

/** Лише поля товару, які потрібні розмітці. */
export interface ProductJsonLdSource {
  title: string;
  description?: string | null;
  catalog_number?: string | null;
  article?: string | null;
  price: number | string;
  quantity: number;
  images?: { url: string }[];
  isArchived?: boolean;
  condition?: "used" | "new";
  models?: { model?: { name?: string } | null }[];
}

const CONDITION_URL = {
  used: "https://schema.org/UsedCondition",
  new: "https://schema.org/NewCondition",
} as const;

const availabilityOf = (product: ProductJsonLdSource) =>
  product.isArchived
    ? "https://schema.org/SoldOut"
    : isInStock(product.quantity)
      ? "https://schema.org/InStock"
      : "https://schema.org/BackOrder";

// Google звіряє ціну розмітки з ціною на сторінці, а сторінка показує ₴ за курсом магазину; без курсу — обидві в $.
const offerPrice = (priceUsd: number, usdToUahRate: number | null) =>
  usdToUahRate ? { price: usdToUah(priceUsd, usdToUahRate), priceCurrency: "UAH" } : { price: priceUsd, priceCurrency: "USD" };

// Деталь лише для Touareg чи Cayenne — не «Audi»; без моделей — магазин Audi (підтверджено власником 2026-10-01).
const isAudiPart = (product: ProductJsonLdSource) => {
  const names = (product.models ?? []).map((item) => item.model?.name).filter((name): name is string => Boolean(name));
  return names.length === 0 || names.some(isAudiModel);
};

/**
 * schema.org Product для пошуковиків. Ціна в базі зберігається в USD.
 * «Договірна» (0) — null: без ціни, відгуків і рейтингу Google вважає розмітку товару недійсною.
 */
export function buildProductJsonLd(product: ProductJsonLdSource, usdToUahRate: number | null = null) {
  const price = Number(product.price);
  if (!(price > 0)) return null;

  const images = (product.images ?? [])
    .map((image) => productImageUrl(image.url))
    .filter((url): url is string => url !== null);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || product.title,
    ...(isAudiPart(product) && { brand: { "@type": "Brand", name: "Audi" } }),
    ...(product.catalog_number && { mpn: product.catalog_number }),
    ...(product.article && { sku: product.article }),
    ...(images.length > 0 && { image: images }),
    offers: {
      "@type": "Offer",
      ...offerPrice(price, usdToUahRate),
      availability: availabilityOf(product),
      // Only what a manager set in the admin; claiming «new» for a used part would mislead buyers and Google.
      ...(product.condition && { itemCondition: CONDITION_URL[product.condition] }),
      hasMerchantReturnPolicy: MERCHANT_RETURN_POLICY,
    },
  };
}
