import { hasBottomNav, type PageKind } from "./page-kind";

/**
 * Відступ унизу футера на телефоні під фіксовану панель, щоб остання ланка футера не ховалась під нею.
 * Панель «Купити» на товарі — 72 px плюс safe area iPhone (до 34 px), тож 96 px; нижнє меню — 64 px.
 */
export const bottomBarSpace = (kind: PageKind): string => {
  if (kind === "product") return "max-lg:pb-24";
  return hasBottomNav(kind) ? "max-lg:pb-16" : "";
};
