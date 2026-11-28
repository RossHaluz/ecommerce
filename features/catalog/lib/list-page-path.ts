// Сторінки списку — окремі адреси (/q7-4m/page/2), а не ?page=2: Google не ходить за параметрами й кнопками,
// і раніше бачив лише перші ~50 товарів кожного списку.
const PAGE_SUFFIX = /\/page\/(\d+)\/?$/;

/** Номер сторінки з адреси списку; перша сторінка суфікса не має. */
export const pageFromPath = (pathname: string): number | null => {
  const match = pathname.match(PAGE_SUFFIX);
  return match ? Number(match[1]) : null;
};

/** Адреса списку без номера сторінки. */
export const listBasePath = (pathname: string) => pathname.replace(PAGE_SUFFIX, "") || "/";

/** Адреса N-ї сторінки: перша — сама основа, щоб у неї не було двійника /page/1. */
export const listPagePath = (basePath: string, page: number) => {
  if (page <= 1) return basePath;
  return basePath === "/" ? `/page/${page}` : `${basePath}/page/${page}`;
};

/** Сегмент маршруту [page]: «1» — двійник першої сторінки, ціле ≥ 2 — сторінка, решта — неіснуюча адреса. */
export const parsePageSegment = (raw: string): number | "first" | null => {
  // Без нулів попереду: /page/02 був би двійником /page/2.
  if (!/^[1-9]\d*$/.test(raw)) return null;
  const page = Number(raw);
  if (page === 1) return "first";
  return page >= 2 ? page : null;
};
