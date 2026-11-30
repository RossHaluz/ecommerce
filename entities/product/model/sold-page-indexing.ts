/** Скільки днів сторінка проданої деталі лишається в Google: позиції не втрачаються, а покупець бачить схожі в наявності. */
export const SOLD_PAGE_DAYS = 60;

const DAY_MS = 24 * 60 * 60 * 1000;

export interface SoldPageSource {
  isArchived?: boolean;
  /** Коли продано (ISO); немає — продано до того, як дату почали записувати, тобто давно. */
  archivedAt?: string | null;
}

/** Чи закривати сторінку від Google: товар у продажу — ні; продано недавно — ні; давно чи невідомо коли — так. */
export function hideSoldPageFromGoogle({ isArchived, archivedAt }: SoldPageSource, now: Date = new Date()): boolean {
  if (!isArchived) return false;
  const soldAt = archivedAt ? Date.parse(archivedAt) : NaN;
  if (Number.isNaN(soldAt)) return true;
  return now.getTime() - soldAt > SOLD_PAGE_DAYS * DAY_MS;
}
