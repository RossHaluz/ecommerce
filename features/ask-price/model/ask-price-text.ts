import { productHref } from "@/entities/product/model/product-href";
import { productTitle } from "@/entities/product/model/product-heading";
import { SITE_URL } from "@/lib/seo/site-url";

export interface AskPriceSubject {
  id: string;
  title: string;
  catalog_number?: string;
  article?: string;
  product_name: string;
}

/**
 * Що саме цікавить покупця — однаково для заявки менеджеру й для набраного повідомлення у Viber:
 * назва, номери й посилання, щоб менеджер відкрив саме цю деталь, а не шукав її.
 */
const partMessage = (lead: string, product: AskPriceSubject) =>
  [
    `${lead}: ${productTitle(product.title)}`,
    product.catalog_number && `OE ${product.catalog_number}`,
    product.article && `арт. ${product.article}`,
    `${SITE_URL}${productHref(product.product_name)}`,
  ]
    .filter(Boolean)
    .join(", ");

export const askPriceText = (product: AskPriceSubject) => partMessage("Хочу дізнатися ціну до", product);

/** Вживану деталь купують очима: людина гортає фото й хоче побачити стан ближче. */
export const morePhotosText = (product: AskPriceSubject) => partMessage("Надішліть, будь ласка, більше фото чи відео", product);
