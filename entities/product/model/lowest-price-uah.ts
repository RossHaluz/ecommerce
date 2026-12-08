import { usdToUah } from "@/lib/format/price";
import { isInStock } from "./is-in-stock";

interface PricedProduct {
  price: string | number;
  quantity: number;
}

/** Найменша гривнева ціна серед товарів у наявності; null — коли всі «договірні», продані або курсу немає. */
export function lowestPriceUah(products: PricedProduct[], usdToUahRate: number | null | undefined): number | null {
  if (!usdToUahRate) return null;
  const prices = products
    .filter((product) => isInStock(product.quantity) && Number(product.price) > 0)
    .map((product) => usdToUah(product.price, usdToUahRate));
  return prices.length ? Math.min(...prices) : null;
}
