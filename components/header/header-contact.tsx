"use client";

import { useTranslations } from "next-intl";
import { PhoneCall } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import CallMeDialogContent from "@/components/call-me/call-me-dialog-content";
import { PhoneNumbersDropdown } from "@/components/phone-numbers-dropdown";

/** Телефони й «Замовити дзвінок» — десктопний блок; на телефоні є окрема кнопка виклику. */
const HeaderContact = () => {
  const t = useTranslations("contact");

  return (
    <div className="lg:flex lg:flex-col gap-1 hidden">
      <div className="flex items-center gap-2">
        <PhoneCall className="stroke-[#FFFDFD]" />
        <PhoneNumbersDropdown />
      </div>

      <Dialog>
        <DialogTrigger className="underline">{t("orderCall")}</DialogTrigger>
        <CallMeDialogContent />
      </Dialog>
    </div>
  );
};

export default HeaderContact;
