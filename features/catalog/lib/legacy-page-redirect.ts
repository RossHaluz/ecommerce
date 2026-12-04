import { listPagePath, parsePageSegment } from "./list-page-path";

const LOCALE_PREFIX = /^\/pl(?=\/|$)/;
// Списки каталогу: головна, модель (/q7-4m-2015-2019), категорія й «категорія × модель».
const CATALOG_LIST = /^\/$|^\/categories\/[^/]+(\/[^/]+)?$|^\/[^/]+$/;
// Односегментні сторінки, що не є моделями; ?page у пошуку й кабінеті — їхній власний.
const NOT_A_LIST = new Set(["/categories", "/search", "/cart", "/checkout", "/contacts", "/returns", "/privacy", "/favorites", "/success", "/account", "/auth"]);

/**
 * Стара адреса сторінки списку (?page=3), яку Google уже знає, → /page/3; ?page=1 чи сміття → просто список.
 * null — переадресація не потрібна.
 */
export function legacyPageRedirect(url: URL): URL | null {
  const raw = url.searchParams.get("page");
  if (raw === null) return null;

  const prefix = url.pathname.match(LOCALE_PREFIX)?.[0] ?? "";
  const path = url.pathname.slice(prefix.length) || "/";
  if (!CATALOG_LIST.test(path) || NOT_A_LIST.has(path)) return null;

  const page = parsePageSegment(raw);
  const target = new URL(url);
  target.searchParams.delete("page");
  target.pathname = `${prefix}${listPagePath(path, typeof page === "number" ? page : 1)}`.replace(/(.)\/$/, "$1");
  return target;
}
