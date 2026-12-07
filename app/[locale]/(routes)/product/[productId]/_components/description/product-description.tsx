import { useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";
import type { ProductPassport } from "@/entities/product/model/product-passport";
import { DescriptionFact } from "./description-fact";
import { SellerNote } from "./seller-note";
import { SearchPhrases } from "@/components/seo/search-phrases";
import { STOCK_FACT_STYLE } from "./stock-fact-style";

interface ProductDescriptionProps {
  passport: ProductPassport;
  /** Ручний опис менеджера (HTML з адмінки), якщо є. */
  sellerNote?: string;
}

/** Картка «Опис», як «Характеристики» поруч: головне речення, примітка продавця, факти з іконками, пошукові фрази. */
export const ProductDescription = ({ passport, sellerNote }: ProductDescriptionProps) => {
  const t = useTranslations("product");
  const stock = STOCK_FACT_STYLE[passport.stock.state];

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-[#FFFDFD] p-4 lg:p-6">
      <h2 className="m-0 text-lg lg:text-xl font-extrabold text-[#2E2E2E]">{t("description")}</h2>
      <p className="m-0 text-[15px] lg:text-base font-semibold leading-relaxed text-[#2E2E2E]">{passport.intro}</p>
      {sellerNote?.trim() && <SellerNote title={t("passport.sellerNote")} html={sellerNote} />}
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        <DescriptionFact icon={stock.icon} tone={stock.tone}>
          {passport.stock.text}
        </DescriptionFact>
        <DescriptionFact icon={ShieldCheck} tone="brand">
          {passport.check}
        </DescriptionFact>
      </ul>
      <SearchPhrases title={t("passport.searchedTitle")} phrases={passport.searchPhrases} />
    </section>
  );
};
