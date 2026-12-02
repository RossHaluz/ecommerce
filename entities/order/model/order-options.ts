/** Варіанти доставки на екрані. Бекенд знає лише postService (+ заповнена адреса чи відділення). */
export const DELIVERY_METHODS = ["warehouse", "courier", "pickup", "transporter"] as const;
export type DeliveryMethod = (typeof DELIVERY_METHODS)[number];

export type PostService = "novaPoshta" | "pickup" | "transporter";

/** «Інший перевізник» лишився тільки в старих дроп-замовленнях (до 2026-12): на оформленні його немає. */
export const CHECKOUT_DELIVERY_METHODS = ["warehouse", "courier", "pickup"] as const satisfies readonly DeliveryMethod[];
export type CheckoutDeliveryMethod = (typeof CHECKOUT_DELIVERY_METHODS)[number];

const POST_SERVICE: Record<DeliveryMethod, PostService> = {
  warehouse: "novaPoshta",
  courier: "novaPoshta",
  pickup: "pickup",
  transporter: "transporter",
};

export const toPostService = (method: DeliveryMethod): PostService => POST_SERVICE[method];

/** Зворотно для збереженого замовлення: кур'єр і відділення в бекенді — обидва novaPoshta, різниться лише адреса. */
export const deliveryMethodOf = ({ postService, address }: { postService?: string; address?: string }): DeliveryMethod => {
  if (postService === "pickup" || postService === "transporter") return postService;
  return address?.trim() ? "courier" : "warehouse";
};

// Написання «Delivary» — з бази й адмінки; виправлення = міграція даних, не правка тут.
export const PAYMENT_METHODS = ["cashOnDelivary", "payByCard"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const isPaymentMethod = (value: unknown): value is PaymentMethod => PAYMENT_METHODS.includes(value as PaymentMethod);
