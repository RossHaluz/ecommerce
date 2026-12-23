import { DEFAULT_LOCALE, LOCALES } from "@/i18n/locales";
import { listPagePath, parsePageSegment } from "./list-page-path";

// /uk знімає defaultLocaleRedirect раніше в ланцюжку; тут лишаються мови з префіксом — і /ru, і /pl.
const LOCALE_PREFIX = new RegExp(`^/(${LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).join("|")})(?=/|$)`);
// Списки каталогу: головна, модель (/q7-4m-2015-2019), категорія й «категорія × модель».
const CATALOG_LIST = /^\/$|^\/categories\/[^/]+(\/[^/]+)?$|^\/[^/]+$/;
// Односегментні сторінки, що не є моделями; ?page у пошуку й кабінеті — їхній власний.
const NOT_A_LIST = new Set(["/categories", "/search", "/cart", "/checkout", "/contacts", "/returns", "/favorites", "/success", "/account", "/auth"]);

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
