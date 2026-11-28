const MAX_PAGES_TO_SHOW = 5;

/** Не більше п'яти номерів навколо поточної сторінки, не виходячи за межі списку. */
export const visiblePages = (currentPage: number, totalPages: number) => {
  let start = Math.max(1, currentPage - Math.floor(MAX_PAGES_TO_SHOW / 2));
  const end = Math.min(totalPages, start + MAX_PAGES_TO_SHOW - 1);
  start = Math.max(1, end - MAX_PAGES_TO_SHOW + 1);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};
