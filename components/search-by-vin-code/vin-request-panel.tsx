"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import SearchVinForm from "./search-vin-form";

/** The VIN request form laid out on a page rather than in a dialog. */
export const VinRequestPanel = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const t = useTranslations("vin");
  const tContact = useTranslations("contact");

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-solid border-[#E4E4E4] bg-white p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-extrabold text-[#111111]">{isSuccess ? tContact("callMeDialogThanks") : t("title")}</h2>
        <p className="text-[15px] leading-6 text-[#484848]">{isSuccess ? tContact("callMeDialogSuccessDescription") : t("description")}</p>
      </div>
      {!isSuccess && <SearchVinForm setIsSuccess={setIsSuccess} />}
    </section>
  );
};
