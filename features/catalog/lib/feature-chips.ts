import { isBadgeKey, type BadgeKey } from "@/entities/product/model/title-badges";

export interface FeatureChip {
  key: BadgeKey;
  selected: boolean;
  /** Скільки товарів у поточному списку має ознаку; у вибраної — немає: її мають усі показані. */
  count?: number;
}

/** Вибрані ознаки першими — їх видно й можна зняти навіть тоді, коли під них нічого не знайшлось. */
export const featureChips = (facets: { key: string; count: number }[], chosen: BadgeKey[]): FeatureChip[] => [
  ...chosen.map((key) => ({ key, selected: true })),
  ...facets
    .filter((facet): facet is { key: BadgeKey; count: number } => isBadgeKey(facet.key) && !chosen.includes(facet.key))
    .map(({ key, count }) => ({ key, count, selected: false })),
];
