import { useTranslations } from "next-intl";
import { brandedModelName } from "@/lib/seo/model-brand";
import { FitPlate } from "./fit-plate";

export const FitYes = ({ car, onChange }: { car: string; onChange: () => void }) => {
  const t = useTranslations("product.fit");

  return <FitPlate tone="yes" title={t("yes", { car: brandedModelName(car) })} onChange={onChange} />;
};
