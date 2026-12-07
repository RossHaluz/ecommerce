import { useTranslations } from "next-intl";
import { morePhotosText, type AskPriceSubject } from "../model/ask-price-text";
import { AskPriceMessengers } from "./ask-price-messengers";

/**
 * Єдиний на картці блок «зв'язатися» — одразу під фото, де людина найдовше роздивляється стан
 * (Clarity: 18% усіх тапів — стрілка галереї). Тут же питають і про сумісність.
 */
export const MorePhotosCard = ({ product }: { product: AskPriceSubject }) => {
  const t = useTranslations("askPrice");
  return (
    <section className="rounded-xl bg-[#FFFDFD] p-4">
      <AskPriceMessengers text={morePhotosText(product)} label={t("morePhotos")} withCall />
    </section>
  );
};
