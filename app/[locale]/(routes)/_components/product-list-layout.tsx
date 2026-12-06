"use client";
import { FC, Fragment, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { ProductCard } from "@/features/catalog/components/product-card/product-card";
import { selectCurrentCustomizer } from "@/redux/customizer/selectors";
import { useHydratedSelector } from "@/hooks/use-hydrated-selector";
import { useWarmProductRoute } from "@/features/catalog";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/types";
import { Button } from "@/components/ui/button";
import RefreshIcon from "/public/refresh.svg";
import Pagination from "@/components/pagination";
import { isHistoryNavigation } from "@/hooks/back-navigation";
import { useNearViewport } from "@/hooks/use-near-viewport";

// Перший екран телефона з запасом. Решта до lg прихована (display:none), доки людина
// не догорне: інакше Chrome заздалегідь тягне 25+ фото «біля екрана» і вони
// відсувають перше фото. На ПК видно все одразу — домальовування там зсувало футер (CLS).
const FIRST_PAINT_ITEMS = 8;
const EXPAND_MARGIN = "400px";

interface ProductListLayoutProps {
  items: Product[];
  page: number;
  totalPages: number;
  canShowMore: boolean;
  isFetchingMore?: boolean;
  isStale?: boolean;
  onShowMore?: () => void;
  /** Блок на всю ширину після перших карток (напр. перевірка за VIN у пошуку). */
  inline?: ReactNode;
  /** Фільтри з адреси для посилань пагінації; є лише в живого списку. */
  search?: string;
}

// 6 ділиться на 2 і 3 колонки; на 4 решту ряду добирає grid-flow-dense.
const INLINE_AFTER = 6;

/** Лише вигляд списку: і кешований HTML, і живий список рендерять саме його. */
export const ProductListLayout: FC<ProductListLayoutProps> = ({
  items,
  page,
  totalPages,
  canShowMore,
  isFetchingMore = false,
  isStale = false,
  onShowMore,
  inline,
  search,
}) => {
  const t = useTranslations("common");
  const currentCustomizer = useHydratedSelector(selectCurrentCustomizer);
  // «Назад» до списку — одразу весь, щоб браузер відновив прокрутку на потрібну картку.
  const [startsFull] = useState(isHistoryNavigation);
  const [expandedByUser, setExpandedByUser] = useState(false);
  const [sentinelRef, isNearEnd] = useNearViewport<HTMLDivElement>(EXPAND_MARGIN, !startsFull);
  const showAll = startsFull || expandedByUser || isNearEnd || items.length <= FIRST_PAINT_ITEMS;
  useWarmProductRoute(items[0]?.product_name);

  return (
    <div className="flex flex-col gap-6 w-full">
      <ul
        aria-busy={isStale}
        // Телефон: сітка заходить у поля контейнера (16 → 8 px) — дві картки в ряд ширші.
        className={cn("-mx-2 grid grid-cols-1 gap-2 transition-opacity md:mx-0 md:gap-4", {
          "grid-cols-1": currentCustomizer === "list",
          // Поруч бічне меню категорій: 4 колонки давали картку ~250 px — фото й ціна дрібні.
          "grid-cols-2 lg:grid-cols-3 min-[1600px]:grid-cols-4": currentCustomizer === "grid",
          "opacity-60": isStale,
          "grid-flow-row-dense": Boolean(inline),
        })}
      >
        {items.map((item, index) => (
          <Fragment key={item.id}>
            <ProductCard
              item={item}
              index={index}
              className={!showAll && index >= FIRST_PAINT_ITEMS ? "max-lg:hidden" : undefined}
            />
            {inline && index === Math.min(INLINE_AFTER, items.length) - 1 && <li className="col-span-full">{inline}</li>}
          </Fragment>
        ))}
      </ul>
      {!showAll && <div ref={sentinelRef} aria-hidden />}

      <div className="flex flex-col gap-2">
        <Button
          type="button"
          className="flex items-center gap-4 max-w-max border border-solid shadow-md text-[#111111] bg-white hover:text-white mx-auto"
          disabled={!canShowMore || isFetchingMore}
          onClick={() => {
            setExpandedByUser(true);
            onShowMore?.();
          }}
        >
          <RefreshIcon
            className={cn({
              "animate-spin transform transition-all duration-300": isFetchingMore,
            })}
          />
          {t("showMore")}
        </Button>

        <Pagination currentPage={page} totalPages={totalPages} search={search} />
      </div>
    </div>
  );
};
