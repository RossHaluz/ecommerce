import { LIST_QUERY_KEYS, type ListQuery } from "@/lib/api/list-query";
import { pageFromPath } from "./list-page-path";

/** Що з адреси визначає вміст списку товарів. */
export interface ListParams extends ListQuery {
  page: number;
  searchValue?: string;
}

/** Те, що сервер рендерить для кешованих сторінок: перша сторінка без фільтрів. */
export const DEFAULT_LIST_PARAMS: ListParams = { page: 1 };

const FILTER_KEYS = [...LIST_QUERY_KEYS, "searchValue"] as const;

/** Каталог несе сторінку в адресі (/page/2), пошук — у ?page=2; адреса переважає. */
export function parseListParams(query: { get(key: string): string | null }, pathname = ""): ListParams {
  const queryPage = Number(query.get("page"));
  const page = pageFromPath(pathname) ?? (Number.isInteger(queryPage) && queryPage > 0 ? queryPage : 1);
  const params: ListParams = { page };

  for (const key of FILTER_KEYS) {
    const value = query.get(key);
    if (value) params[key] = value;
  }
  return params;
}

export const sameListParams = (a: ListParams, b: ListParams) =>
  a.page === b.page && FILTER_KEYS.every((key) => a[key] === b[key]);
