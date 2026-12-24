import { LOCALES } from "@/i18n/locales";

export type PageKind =
  | "home"
  | "list"
  | "product"
  | "cart"
  | "checkout"
  | "search"
  | "vin"
  | "info"
  | "favorites"
  | "account"
  | "orderDone"
  | "auth";

const KIND_BY_FIRST_SEGMENT: Record<string, PageKind> = {
  page: "home",
  categories: "list",
  product: "product",
  cart: "cart",
  checkout: "checkout",
  search: "search",
  vin: "vin",
  about: "info",
  contacts: "info",
  delivery: "info",
  returns: "info",
  favorites: "favorites",
  account: "account",
  success: "orderDone",
  auth: "auth",
};

/** Модель живе на корені (/q7, /q7-4m-2020-2024), тож невідомий перший сегмент — це список. */
export const pageKind = (pathname: string): PageKind => {
  const segments = pathname.split("/").filter(Boolean);
  const first = (LOCALES as readonly string[]).includes(segments[0]) ? segments[1] : segments[0];
  if (!first) return "home";
  return KIND_BY_FIRST_SEGMENT[first] ?? "list";
};

/** Нижнє меню телефона стоїть лише в групі (main): головна й списки. */
export const hasBottomNav = (kind: PageKind) => kind === "home" || kind === "list";
