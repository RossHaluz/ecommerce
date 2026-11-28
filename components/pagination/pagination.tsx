"use client";
import { FC } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { listPageHref } from "@/features/catalog/lib/list-page-href";
import { cn } from "@/lib/utils";
import { PageArrow } from "./page-arrow";
import { visiblePages } from "./visible-pages";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Поточний запит (фільтри); кешований HTML рендериться без нього. */
  search?: string;
}

/** Справжні посилання, а не кнопки: Google ходить лише за посиланнями і так доходить до кожного товару. */
const Pagination: FC<PaginationProps> = ({ currentPage, totalPages, search = "" }) => {
  const pathname = usePathname();
  const t = useTranslations("a11y");
  const hrefFor = (page: number) => listPageHref(pathname, search, page);

  return (
    // На 320–360 px сім кнопок з відступами 16 px вилазили за край і давали горизонтальну прокрутку сторінки.
    <nav className="mx-auto flex flex-wrap items-center justify-center gap-1 md:gap-4">
      <PageArrow href={hrefFor(currentPage - 1)} label={t("previousPage")} direction="previous" disabled={currentPage <= 1} />

      {visiblePages(currentPage, totalPages).map((page) => {
        const isCurrentPage = page === currentPage;
        return (
          <Link
            key={page}
            href={hrefFor(page)}
            aria-label={t("page", { number: page })}
            aria-current={isCurrentPage ? "page" : undefined}
            className={cn("text-[#484848] flex items-center justify-center h-9 w-9", {
              "bg-[#c0092a] text-white rounded-full": isCurrentPage,
              "hover:bg-accent": !isCurrentPage,
            })}
          >
            {page}
          </Link>
        );
      })}

      <PageArrow href={hrefFor(currentPage + 1)} label={t("nextPage")} direction="next" disabled={currentPage >= totalPages} />
    </nav>
  );
};

export default Pagination;
