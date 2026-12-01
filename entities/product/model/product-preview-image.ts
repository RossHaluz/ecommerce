import type { PreviewImage } from "@/lib/seo/social-preview";
import { productImageAlt, type ProductImageAltSource } from "./product-image-alt";
import { productImageUrl } from "./product-image-url";

export interface ProductPreviewSource extends ProductImageAltSource {
  images?: { url: string }[];
}

/** Перше фото товару для картки посилання; null — фото немає. */
export function productPreviewImage(product: ProductPreviewSource): PreviewImage | null {
  const url = productImageUrl(product.images?.[0]?.url);
  return url ? { url, alt: productImageAlt(product) } : null;
}

/** Для сторінки списку — фото першого товару, у якого воно є. */
export function firstProductPreviewImage(products: ProductPreviewSource[] = []): PreviewImage | null {
  for (const product of products) {
    const image = productPreviewImage(product);
    if (image) return image;
  }
  return null;
}
