import { useTranslations } from "next-intl";
import { partQuestionText, type AskPriceSubject } from "../model/ask-price-text";
import { AskPriceMessengers } from "./ask-price-messengers";

/** Дорогу вживану деталь спершу обговорюють, а не купують кнопкою — тож написати менеджеру має бути на один дотик. */
export const PartQuestionMessengers = ({ product }: { product: AskPriceSubject }) => {
  const t = useTranslations("askPrice");
  return <AskPriceMessengers text={partQuestionText(product)} label={t("questionWrite")} />;
};
