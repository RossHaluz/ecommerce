import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ScanSearch } from "lucide-react";
import { Link } from "@/i18n/routing";
import SearchByVinCode from "@/components/search-by-vin-code/search-by-vin-code";
import { categoryLabel } from "@/entities/category/model/category-names/localized-category-name";
import { partsForCar } from "@/entities/product/model/parts-for-car";
import { brandedModelName } from "@/lib/seo/model-brand";
import type { Model, Product } from "@/lib/types";
import { FitPlate } from "./fit-plate";

interface FitNoProps {
  car: Pick<Model, "modelName" | "name">;
  categories: Product["categories"];
  onChange: () => void;
}

/** Машини немає в списку сумісності: найнадійніше — VIN, а поруч дорога до такої ж деталі саме для неї. */
export const FitNo = ({ car, categories, onChange }: FitNoProps) => {
  const t = useTranslations("product");
  const locale = useLocale();
  const carName = brandedModelName(car.name);
  const { category, href } = partsForCar(categories, car.modelName);

  return (
    <FitPlate tone="no" title={t("fit.no", { car: carName })} onChange={onChange}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <SearchByVinCode
          trigger={
            <button
              type="button"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#8A5300] px-3 text-sm font-bold text-[#8A5300]"
            >
              <ScanSearch size={16} aria-hidden />
              {t("checkByVin")}
            </button>
          }
        />
        {/* Стрілка в рядку тексту, а не окремим flex-елементом: інакше на телефоні вона відривається до правого краю. */}
        <Link href={href} prefetch={false} className="py-2.5 text-sm font-bold text-[#C0092A]">
          {category
            ? t("fit.partsInCategory", { category: categoryLabel(category, locale), car: carName })
            : t("fit.allParts", { car: carName })}
          <ArrowRight size={16} className="ml-1 inline-block align-[-3px]" aria-hidden />
        </Link>
      </div>
    </FitPlate>
  );
};
