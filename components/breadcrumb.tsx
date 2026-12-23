"use client";
import React, { FC, Suspense, useMemo } from "react";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { Home } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";
import { buildBreadcrumbTrail, type Crumb } from "@/lib/breadcrumbs/build-breadcrumb-trail";
import { isHomePath } from "@/lib/breadcrumbs/is-home-path";
import { translatedCategoryName } from "@/entities/category/model/category-names/localized-category-name";
import { useCategories } from "@/features/catalog";
import { categoryNameBySlug } from "@/features/catalog/lib/category-name-by-slug";

const BreadcrumbsView: FC<{ searchValue?: string | null }> = ({ searchValue }) => {
  const pathname = usePathname();
  const locale = useParams()?.locale as string | undefined;
  const t = useTranslations("nav");
  const { data: categories } = useCategories();
  const names = useMemo(() => categoryNameBySlug(categories ?? []), [categories]);

  // The real name from the tree: transliterating the address read «Решітки в бампер» after the rename.
  const trail: Crumb[] = buildBreadcrumbTrail({
    path: pathname,
    locale,
    searchValue,
    pageLabel: (page) => t("page", { page }),
    segmentLabel: (segment) => names.get(segment) ?? translatedCategoryName(segment, locale ?? ""),
  });

  return (
    <Breadcrumb className={cn({ hidden: isHomePath(pathname, locale) })}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/" aria-label={t("home")}>
            <Home size={16} className="stroke-gray-500" />
          </BreadcrumbLink>
        </BreadcrumbItem>

        {trail.map(({ label, href }, index) => (
          <React.Fragment key={`${index}-${href ?? label}`}>
            <BreadcrumbSeparator className="text-gray-500" />
            <BreadcrumbItem>
              {href ? (
                <BreadcrumbLink href={href} className="text-gray-600">
                  {label}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

const BreadcrumbsFromQuery = () => {
  const query = useSearchParams();
  return <BreadcrumbsView searchValue={query.get("searchValue")} />;
};

/**
 * Власна Suspense-межа: без неї useSearchParams на кешованій сторінці віддає
 * весь вміст найближчому fallback, і HTML порожніє. Картка товару має власні
 * серверні крихти (TrailBreadcrumbs) — ці лише для каталогу й пошуку.
 */
const Breadcrumbs = () => (
  <Suspense fallback={<BreadcrumbsView />}>
    <BreadcrumbsFromQuery />
  </Suspense>
);

export default Breadcrumbs;
