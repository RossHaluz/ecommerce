import { buildProductHeading, type ProductHeadingSource } from "./product-heading";
import { realOeNumber } from "./oe-number";

export interface ProductImageAltSource extends ProductHeadingSource {
  catalog_number?: string | null;
}

/**
 * Опис фото для Google Картинок: деталь так, як у заголовку сторінки (з моделлю), і OE-номер — за ним деталь шукають
 * і в картинках. Раніше alt був сирою назвою з бази («фара ліва matrix  q8») без номера й моделі.
 */
export function productImageAlt(product: ProductImageAltSource): string {
  const oe = realOeNumber(product.catalog_number);
  return `${buildProductHeading(product)}${oe ? `, OE ${oe}` : ""}`;
}
