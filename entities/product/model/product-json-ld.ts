import { usdToUah } from "@/lib/format/price";
import { partBrand } from "./part-brand";
import { isInStock } from "./is-in-stock";
import { productImageUrl } from "./product-image-url";
import { MERCHANT_RETURN_POLICY } from "./merchant-return-policy";
import { productTitle } from "./product-heading";
import { realOeNumber } from "./oe-number";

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
  const brand = partBrand(product);
  const mpn = realOeNumber(product.catalog_number);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    // Та сама назва, що в H1: Google звіряє розмітку з видимим текстом.
    name: productTitle(product.title),
    description: product.description || productTitle(product.title),
    ...(brand && { brand: { "@type": "Brand", name: brand } }),
    ...(mpn && { mpn }),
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
