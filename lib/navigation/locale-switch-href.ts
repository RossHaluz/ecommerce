import type { Locale } from "@/i18n/locales";
import { localizedPath } from "@/lib/seo/alternates";

/**
 * The same page in another language, at its real address. next-intl's Link with `locale` rendered /uk/... (a 308
 * to the root) on every page, and Google spent crawls on those redirects.
 */
export const localeSwitchHref = (pathname: string, query: string, locale: Locale) => {
  const path = localizedPath(pathname, locale);
  return query ? `${path}?${query}` : path;
};
