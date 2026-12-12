import { getTranslations } from "next-intl/server";
import { brandedModelName } from "@/lib/seo/model-brand";
import { modelLineLinks } from "@/lib/seo/model-line-links";
import type { Model } from "@/lib/types";
import { LinkChips } from "./link-chips";

/** Блок «Покоління Audi Q7»: на сторінці ряду — покоління, на сторінці покоління — посилання на ряд. */
export const ModelLineSection = async ({ locale, model }: { locale: string; model: Model }) => {
  const t = await getTranslations({ locale, namespace: "seo" });
  const line = modelLineLinks(model, (lineName) => t("modelFamilyLink", { model: brandedModelName(lineName) }));
  if (!line) return null;

  return (
    <div className="mt-6">
      <LinkChips title={t("modelGenerationsTitle", { model: brandedModelName(line.lineName) })} links={line.links} />
    </div>
  );
};
