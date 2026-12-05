import { useTranslations } from "next-intl";
import { PhoneCall } from "lucide-react";
import { MAIN_PHONE_HREF } from "@/entities/store/model/contacts";
import { HeaderIconLabel } from "./header-icon-label";

/** Телефон: дзвінок — головний канал продажу запчастин, тож він у шапці, а не лише в меню. */
export const HeaderCallButton = () => {
  const t = useTranslations("a11y");

  return (
    <a href={MAIN_PHONE_HREF} className="shrink-0 lg:hidden">
      <HeaderIconLabel icon={<PhoneCall className="stroke-white" aria-hidden />} label={t("callUs")} compact />
    </a>
  );
};
