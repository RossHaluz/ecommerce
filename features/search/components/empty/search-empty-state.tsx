import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { NothingFoundMarker } from "@/features/floating-layers";
import { searchResultsHref } from "../../model/results-href";
import { FindForMeForm } from "./find-for-me-form";
import { SearchTips } from "./search-tips";
import { TrackNoResults } from "./track-no-results";

interface SearchEmptyStateProps {
  query: string;
  withinModel?: boolean;
  /** Покупець вписав у пошук VIN: це не назва деталі, тож він іде в поле VIN заявки. */
  vin?: string | null;
}

/**
 * Нічого не знайшли — не глухий кут, а заявка: менеджер шукає деталь під замовлення.
 * Не «немає на складі»: нуль часто означає опечатку чи інше написання, а деталь у каталозі є.
 * `withinModel`: шукали лише серед однієї моделі, тож спершу пропонуємо пошук по всіх.
 */
export const SearchEmptyState = ({ query, withinModel = false, vin = null }: SearchEmptyStateProps) => {
  const t = useTranslations("search");
  // Порожньо лише в одній моделі — це не «немає в каталозі» (23.12: «фара q5» з Q7 → 0, у всіх моделях 19).
  const copy = vin
    ? { title: t("vinQueryTitle"), text: t("vinQueryText") }
    : withinModel
      ? { title: t("emptyWithinModelTitle"), text: t("emptyWithinModelText") }
      : { title: t("emptyTitle", { query }), text: t("emptyText") };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <NothingFoundMarker />
      <TrackNoResults query={query} withinModel={withinModel} />
      <section className="flex flex-col gap-4 rounded-xl bg-white p-4 lg:p-6">
        <div className="flex flex-col gap-1.5">
          <h2 className="m-0 text-xl font-extrabold text-[#2E2E2E] [overflow-wrap:anywhere]">{copy.title}</h2>
          <p className="m-0 text-[15px] leading-6 text-[#484848]">{copy.text}</p>
        </div>
        {withinModel && (
          <Link
            href={searchResultsHref(query, null)}
            className="flex min-h-[48px] items-center justify-center rounded-lg bg-[#C0092A] px-4 text-base font-extrabold text-white hover:bg-[#A30722]"
          >
            {t("searchAllModels")}
          </Link>
        )}
        <FindForMeForm query={vin ? "" : query} vin={vin ?? ""} />
      </section>
      <div className="rounded-xl bg-white p-4 lg:p-6">
        <SearchTips />
      </div>
    </div>
  );
};
