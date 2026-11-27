import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

/** Номер сторінки перед назвою магазину: «Бампери Audi Q8 — 18 шт. — сторінка 2 | Audiparts». */
export const withPageNumber = (title: string, label: string) => {
  const brand = title.lastIndexOf(" | ");
  return brand === -1 ? `${title} — ${label}` : `${title.slice(0, brand)} — ${label}${title.slice(brand)}`;
};

/** Сторінки 2, 3… одного списку мають різні заголовки — інакше Google бачить десятки однакових. */
export async function forListPage(meta: Metadata, locale: string, page: number): Promise<Metadata> {
  if (page <= 1 || typeof meta.title !== "string") return meta;
  const t = await getTranslations({ locale, namespace: "seo" });
  const title = withPageNumber(meta.title, t("pageNumber", { page }));
  return { ...meta, title, ...(meta.openGraph && { openGraph: { ...meta.openGraph, title } }) };
}
