import { browserAdSource, type AdSource } from "@/lib/analytics/ad-visit";

export type CreateOrder<T extends { orderNumber: number }> = (payload: unknown) => Promise<T | null>;

/**
 * createOrder повертає null при збої бекенда — без цієї перевірки людина бачила «Дякуємо», а замовлення не існувало.
 * Тут, а не в кожній формі: так позначку реклами отримує будь-яке замовлення з сайту.
 */
export async function submitOrder<T extends { orderNumber: number }>(
  payload: object,
  create: CreateOrder<T>,
  adSource: AdSource | null = browserAdSource()
): Promise<T> {
  const order = await create(adSource ? { ...payload, adSource } : payload);
  if (!order) throw new Error("Order was not created");
  return order;
}
