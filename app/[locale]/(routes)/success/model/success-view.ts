import { maskPhone } from "@/lib/format/mask-phone";
import { deliveryMethodOf, isPaymentMethod, type DeliveryMethod, type PaymentMethod } from "@/entities/order/model/order-options";
import type { OrderItem } from "@/redux/order/slice";

export interface StoredOrder {
  orderNumber: number;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  city?: string;
  separation?: string;
  address?: string;
  postService?: string;
  paymentMethod?: string;
  orderItems?: OrderItem[];
}

export type NextStep = "call" | "shipping" | "pickup" | "tracking";

// ТТН шле лише Нова пошта; самовивіз — без відправки взагалі.
const NEXT_STEPS: Record<DeliveryMethod, NextStep[]> = {
  warehouse: ["call", "shipping", "tracking"],
  courier: ["call", "shipping", "tracking"],
  transporter: ["call", "shipping"],
  pickup: ["call", "pickup"],
};

const fullName = (first?: string, last?: string) => [first, last].filter(Boolean).join(" ");

/** Що бачить людина на «Дякуємо»: отримувач з замаскованим телефоном, доставка, наступні кроки. */
export const toSuccessView = (order: StoredOrder) => {
  const deliveryMethod = deliveryMethodOf(order);

  return {
    orderNumber: order.orderNumber,
    recipient: {
      name: fullName(order.firstName, order.lastName),
      phone: maskPhone(order.phone ?? ""),
    },
    deliveryMethod,
    deliveryPlace: [order.city, deliveryMethod === "courier" ? order.address : order.separation].filter(Boolean).join(", "),
    paymentMethod: isPaymentMethod(order.paymentMethod) ? (order.paymentMethod as PaymentMethod) : null,
    nextSteps: NEXT_STEPS[deliveryMethod],
    items: order.orderItems ?? [],
  };
};

export type SuccessView = ReturnType<typeof toSuccessView>;
