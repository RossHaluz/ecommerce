import { notFound } from "next/navigation";
import { permanentRedirect } from "@/i18n/routing";
import { listPagePath, parsePageSegment } from "../lib/list-page-path";

/** Сегмент [page] маршруту: /page/1 — назавжди на основну адресу, будь-що інше, крім цілого ≥ 2, — 404. */
export function resolveListPage(raw: string, basePath: string, locale: string): number {
  const page = parsePageSegment(raw);
  if (page === "first") permanentRedirect({ href: listPagePath(basePath, 1), locale });
  if (page === null || page === "first") notFound();
  return page;
}

/** /page/40 при 35 сторінках — справжня 404, а не порожній список зі статусом 200. */
export function requirePageInRange(page: number, totalPages: number) {
  if (page > 1 && page > totalPages) notFound();
}
