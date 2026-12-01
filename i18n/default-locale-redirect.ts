import { DEFAULT_LOCALE } from "./locales";

const DEFAULT_PREFIX = new RegExp(`^/${DEFAULT_LOCALE}(?=/|$)`);

/**
 * /uk/… → та сама адреса без /uk. next-intl робить це тимчасовим 307, і Google тримав /uk/… як окремі сторінки;
 * постійна переадресація склеює їх з основними. null — адреса вже без префікса.
 */
export function defaultLocaleRedirect(url: URL): URL | null {
  if (!DEFAULT_PREFIX.test(url.pathname)) return null;
  const target = new URL(url);
  target.pathname = url.pathname.replace(DEFAULT_PREFIX, "") || "/";
  return target;
}
