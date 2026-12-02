/** Фільтри списку товарів так, як їх розуміє бекенд. Новий фільтр — новий ключ тут, а не поле в кожному шарі. */
export const LIST_QUERY_KEYS = ["sortByPrice", "stockStatus", "feature", "priced"] as const;

export type ListQuery = Partial<Record<(typeof LIST_QUERY_KEYS)[number], string>>;

/** Лише відомі фільтри з непорожнім рядком: дані приходять із браузера через server action. */
export const pickListQuery = (source: object | null | undefined): ListQuery => {
  const picked: ListQuery = {};
  for (const key of LIST_QUERY_KEYS) {
    const value = (source as Record<string, unknown> | null | undefined)?.[key];
    if (typeof value === "string" && value) picked[key] = value;
  }
  return picked;
};
