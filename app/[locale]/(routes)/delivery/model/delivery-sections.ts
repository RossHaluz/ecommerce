import type { InfoSectionContent } from "@/components/info-page/info-section";

interface Option {
  title: string;
  description: string;
}

export interface DeliveryPageCopy {
  deliveryTitle: string;
  timeTitle: string;
  timeText: string;
  paymentTitle: string;
  inspectTitle: string;
  inspectText: string;
  orderTitle: string;
  orderItems: string[];
  returnsTitle: string;
  returnsText: string;
}

const optionLine = ({ title, description }: Option) => `${title}: ${description.charAt(0).toLowerCase()}${description.slice(1)}`;

/**
 * Способи доставки й оплати беруться з тих самих перекладів, що й у формі оформлення замовлення:
 * сторінка не може пообіцяти те, чого форма не пропонує.
 */
export const buildDeliverySections = (
  page: DeliveryPageCopy,
  checkout: { delivery: Record<string, Option>; payment: Record<string, Option> },
): InfoSectionContent[] => [
  { title: page.deliveryTitle, items: Object.values(checkout.delivery).map(optionLine) },
  { title: page.timeTitle, text: page.timeText },
  { title: page.paymentTitle, items: Object.values(checkout.payment).map(optionLine) },
  { title: page.inspectTitle, text: page.inspectText },
  { title: page.orderTitle, items: page.orderItems },
  { title: page.returnsTitle, text: page.returnsText },
];
