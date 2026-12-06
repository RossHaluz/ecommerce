"use client";

import { useTranslations } from "next-intl";
import { ArrowUpDown } from "lucide-react";
import { DEFAULT_FILTERS, SORTS, type Sort } from "../../lib/list-filters";
import { useListFilters } from "../../hooks/use-list-filters";
import { useFilterLabels } from "./use-filter-labels";

const BUTTON = "relative flex h-11 shrink-0 items-center gap-1.5 rounded-[10px] border border-[#CFCFCF] bg-white px-3 text-[15px] font-extrabold text-[#2E2E2E]";
// Телефон: лише значок — з підписом назва вибраної моделі поруч обрізалась до «Q7 4M (2…».
// md, не sm: у tailwind.config sm = 319px, тож max-sm не ховав нічого.
const LABEL = "max-md:hidden";

/** Заглушка для Suspense: та сама кнопка, щоб у кешованому HTML нічого не стрибало. */
export const SortSelectPlaceholder = () => {
  const labels = useFilterLabels();
  return (
    <span className={BUTTON} aria-hidden>
      <ArrowUpDown size={18} />
      <span className={LABEL}>{labels.sort.popular}</span>
    </span>
  );
};

/**
 * Порядок видно й міняється одним тапом, а не з вікна «Фільтри».
 * Нативний select поверх підпису: системний вибір на телефоні, а ширина — за поточним варіантом, не за найдовшим.
 */
export const SortSelect = () => {
  const t = useTranslations("filters");
  const labels = useFilterLabels();
  const { filters, apply } = useListFilters();

  return (
    <label className={BUTTON}>
      <ArrowUpDown size={18} aria-hidden />
      <span aria-hidden className={LABEL}>
        {labels.sort[filters.sort]}
      </span>
      {filters.sort !== DEFAULT_FILTERS.sort && (
        <span aria-hidden className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#C0092A] md:hidden" />
      )}
      {/* Обрізка лише навколо select: його невидимий текст у Safari вилазив за кнопку й розширював
          сторінку до 422 px — iOS зменшував масштаб, і товари «стрибали». На кнопці не можна: зріже крапку. */}
      <span className="absolute inset-0 overflow-hidden rounded-[10px]">
        <select
          aria-label={t("sortFirst")}
          value={filters.sort}
          onChange={(event) => apply({ ...filters, sort: event.target.value as Sort })}
          className="h-full w-full cursor-pointer opacity-0"
        >
          {SORTS.map((sort) => (
            <option key={sort} value={sort}>
              {labels.sort[sort]}
            </option>
          ))}
        </select>
      </span>
    </label>
  );
};
