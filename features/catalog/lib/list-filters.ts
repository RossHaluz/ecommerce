import { isBadgeKey, type BadgeKey } from "@/entities/product/model/title-badges";

export const SORTS = ["popular", "new", "desc", "asc"] as const;
export const STOCKS = ["all", "in_stock", "pre_order"] as const;

export type Sort = (typeof SORTS)[number];
export type Stock = (typeof STOCKS)[number];

export interface ListFilters {
  sort: Sort;
  stock: Stock;
  /** Ознаки з назви («ліва», «Matrix»): товар має мати всі вибрані. */
  features: BadgeKey[];
  /** Лише товари з ціною — без «Ціна договірна». */
  priced: boolean;
}

// Бекенд без параметра показує спершу найпереглядуваніші товари з ціною — це й є «за замовчуванням».
export const DEFAULT_FILTERS: ListFilters = { sort: "popular", stock: "all", features: [], priced: false };

const pick = <T extends string>(allowed: readonly T[], value: string | null, fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

const readFeatures = (raw: string | null): BadgeKey[] =>
  (raw ?? "").split(",").filter(isBadgeKey).filter((key, index, keys) => keys.indexOf(key) === index);

export const readFilters = (search: string): ListFilters => {
  const params = new URLSearchParams(search);
  return {
    sort: pick(SORTS, params.get("sortByPrice"), DEFAULT_FILTERS.sort),
    stock: pick(STOCKS, params.get("stockStatus"), DEFAULT_FILTERS.stock),
    features: readFeatures(params.get("feature")),
    priced: params.get("priced") === "1",
  };
};

/** Нові фільтри — нова видача з першої сторінки; пошуковий запит лишається. */
export const filtersQuery = (search: string, next: ListFilters) => {
  const query = new URLSearchParams();
  const searchValue = new URLSearchParams(search).get("searchValue");
  if (searchValue) query.set("searchValue", searchValue);
  if (next.sort !== DEFAULT_FILTERS.sort) query.set("sortByPrice", next.sort);
  if (next.stock !== DEFAULT_FILTERS.stock) query.set("stockStatus", next.stock);
  if (next.features.length) query.set("feature", next.features.join(","));
  if (next.priced) query.set("priced", "1");
  const text = query.toString();
  return text ? `?${text}` : "";
};

// Без сортування: воно не звужує список і видне на власній кнопці.
export const activeFilterCount = (filters: ListFilters) =>
  Number(filters.stock !== DEFAULT_FILTERS.stock) +
  filters.features.length +
  Number(filters.priced);

/** «Скинути» знімає фільтри, а вибраний порядок лишає: він на власній кнопці, не у вікні фільтрів. */
export const clearFilters = (filters: ListFilters): ListFilters => ({ ...DEFAULT_FILTERS, sort: filters.sort });

/** Тап по чипу ознаки: додає її або знімає, якщо вже вибрана. */
export const toggleFeature = (filters: ListFilters, key: BadgeKey): ListFilters => ({
  ...filters,
  features: filters.features.includes(key) ? filters.features.filter((item) => item !== key) : [...filters.features, key],
});
