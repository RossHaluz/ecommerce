import { usdToUah } from "@/lib/format/price";
import { type ProductHeadingSource } from "./product-heading";
import { merchantTitle } from "./merchant-title";
import { productHref } from "./product-href";
import { productImageUrl } from "./product-image-url";
import { isInStock } from "./is-in-stock";
import { merchantProductType, type CategoryPaths } from "./merchant-product-type";
import { leadWithLargePhoto, type SizedPhoto } from "./lead-with-large-photo";
import { buildProductPassport, passportText, type PassportTranslate } from "./product-passport";
import { isAudiPart } from "./is-audi-part";
import { popularityLabel, priceBandLabel } from "./merchant-custom-labels";
import { merchantOfferId } from "./merchant-offer-id";

export interface MerchantFeedSource extends ProductHeadingSource {
  product_name: string;
  article?: string | null;
  description?: string | null;
  price: number | string;
  quantity: number;
  catalog_number?: string | null;
  images?: SizedPhoto[];
  condition?: "used" | "new";
  categories?: { categoryId: string }[];
  popularity?: number;
}

export interface MerchantFeedItem {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink: string;
  additionalImageLinks: string[];
  price: string;
  availability: "in_stock";
  condition: "used" | "new";
  /** Лише для деталей Audi; деталь тільки до Touareg марки «Audi» не отримує — Google звіряє її з mpn. */
  brand?: "Audi";
  mpn?: string;
  productType?: string;
  /** custom_label_0, custom_label_1 — price band and popularity, for bid groups in the Shopping campaign. */
  customLabels: [string, string];
}

// Google takes at most 10 extra photos per offer.
const MAX_EXTRA_IMAGES = 10;

/**
 * One Google Shopping offer, or null when Google would reject it: no price («договірна»), no photo, out of stock
 * (backorder needs a date we do not have) or an unknown condition (left empty, Google assumes «new»).
 * The id is the article — the same id Google gave the products it found on the site, so the feed replaces them.
 */
export function toMerchantFeedItem(
  product: MerchantFeedSource,
  {
    siteUrl,
    usdToUahRate,
    categoryPaths,
    passportT,
  }: { siteUrl: string; usdToUahRate: number; categoryPaths?: CategoryPaths; passportT: PassportTranslate }
): MerchantFeedItem | null {
  const priceUsd = Number(product.price);
  const images = leadWithLargePhoto(product.images ?? []).map((image) => productImageUrl(image.url)).filter((url): url is string => url !== null);
  if (!(priceUsd > 0) || images.length === 0 || !isInStock(product.quantity) || !product.condition) return null;

  const title = merchantTitle(product);
  const priceUah = usdToUah(priceUsd, usdToUahRate);
  const productType =
    categoryPaths && merchantProductType((product.categories ?? []).map((ref) => ref.categoryId), categoryPaths);
  // Той самий опис, що на сторінці; російські фрази — лише для пошуку Google, не для Shopping. У списку категорії —
  // лише id, а опису вони потрібні тільки для тих фраз.
  const passport = buildProductPassport({ ...product, categories: undefined }, passportT, { withRussianPhrases: false });
  return {
    id: merchantOfferId(product),
    title,
    description: passportText(passport, product.description),
    link: `${siteUrl}${productHref(product.product_name)}`,
    imageLink: images[0],
    additionalImageLinks: images.slice(1, 1 + MAX_EXTRA_IMAGES),
    price: `${priceUah} UAH`,
    availability: "in_stock",
    condition: product.condition,
    ...(isAudiPart(product.models) && { brand: "Audi" as const }),
    ...(product.catalog_number?.trim() && { mpn: product.catalog_number.trim() }),
    ...(productType && { productType }),
    customLabels: [priceBandLabel(priceUah), popularityLabel(product.popularity)],
  };
}
