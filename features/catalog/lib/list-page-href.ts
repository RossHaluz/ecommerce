import { listBasePath, listPagePath } from "./list-page-path";

// Пошук закритий від Google і рендериться на кожен запит — йому вистачає ?page=.
const SEARCH_PATH = /^\/search(\/|$)/;

/**
 * Адреса кнопки «сторінка N» для шляху без мови: каталог — /…/page/N, пошук — ?page=N.
 * Фільтри (сортування, наявність) з поточного запиту переходять на нову сторінку.
 */
export function listPageHref(pathname: string, search: string, page: number): string {
  const query = new URLSearchParams(search);
  query.delete("page");

  let path: string;
  if (SEARCH_PATH.test(pathname)) {
    path = pathname;
    if (page > 1) query.set("page", String(page));
  } else {
    path = listPagePath(listBasePath(pathname), page);
  }

  const rest = query.toString();
  return rest ? `${path}?${rest}` : path;
}
