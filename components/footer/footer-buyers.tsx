"use client";

import { useTranslations } from "next-intl";
import { INFO_LINKS } from "@/lib/navigation/info-links";
import { FooterSection } from "./footer-section";
import { FooterLink } from "./footer-link";

export const FooterBuyers = () => {
  const t = useTranslations("nav");

  return (
    <FooterSection title={t("buyers")}>
      {INFO_LINKS.map(({ href, labelKey }) => (
        <FooterLink key={href} href={href}>
          {t(labelKey)}
        </FooterLink>
      ))}
      <FooterLink href="/cart">{t("cart")}</FooterLink>
    </FooterSection>
  );
};
