import { LIST_QUERY_KEYS } from "@/lib/api/list-query";

const KEPT = [...LIST_QUERY_KEYS, "searchValue"] as const;

/** Фільтри й пошук переживають зміну моделі; сторінка — ні, в іншої моделі їх інша кількість. */
export const keptListQuery = (search: string) => {
  const current = new URLSearchParams(search);
  const kept = new URLSearchParams();
  for (const key of KEPT) {
    const value = current.get(key);
    if (value) kept.set(key, value);
  }
  const query = kept.toString();
  return query ? `?${query}` : "";
};
