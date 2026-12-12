"use client";

import { useTranslations } from "next-intl";
import { useModels } from "@/features/catalog";
import { pickPopularModelLines } from "@/features/catalog/lib/popular-models";
import { brandedModelName } from "@/lib/seo/model-brand";
import { FooterSection } from "./footer-section";
import { FooterLink } from "./footer-link";

export const FooterModels = () => {
  const { data: models = [] } = useModels();
  const t = useTranslations("footer");

  return (
    <FooterSection title={t("popularModels")}>
      {pickPopularModelLines(models).map((line) => (
        <FooterLink key={line.modelName} href={`/${line.modelName}`}>
          {brandedModelName(line.name)}
        </FooterLink>
      ))}
    </FooterSection>
  );
};
