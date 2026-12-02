"use client";

import { useTranslations } from "next-intl";
import type { SearchFacet } from "@/features/search/model/types";
import { useListFilters } from "../../hooks/use-list-filters";
import { featureChips } from "../../lib/feature-chips";
import { toggleFeature } from "../../lib/list-filters";
import { FeatureChip } from "./feature-chip";

/** «Ліва 26 · Matrix 26 · USA 15» над списком: один дотик звужує фари до потрібної сторони й типу. */
export const FeatureChips = ({ facets }: { facets: SearchFacet[] }) => {
  const t = useTranslations();
  const { filters, apply } = useListFilters();
  const chips = featureChips(facets, filters.features);
  if (!chips.length) return null;

  return (
    // Телефон: один рядок, що гортається пальцем, як і чипи категорій.
    <nav
      aria-label={t("filters.features")}
      className="-mx-4 mb-3 flex items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
    >
      {chips.map((chip) => (
        <FeatureChip
          key={chip.key}
          label={t(`productBadge.${chip.key}`)}
          count={chip.count}
          selected={chip.selected}
          onToggle={() => apply(toggleFeature(filters, chip.key))}
        />
      ))}
    </nav>
  );
};
