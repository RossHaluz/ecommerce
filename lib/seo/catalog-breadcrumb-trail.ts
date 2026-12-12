import type { Crumb } from "@/lib/breadcrumbs/build-breadcrumb-trail";

interface CatalogCrumbs {
  category?: { label: string; slug: string };
  model?: { label: string; slug: string };
  /** Ряд, до якого належить покоління моделі: «Головна › Audi Q7 › Audi Q7 4M». */
  family?: { label: string; slug: string } | null;
}

/** Ланцюжок сторінки каталогу (без «Головної») і її шлях — для BreadcrumbList. */
export function catalogBreadcrumbTrail({ category, model, family }: CatalogCrumbs): { trail: Crumb[]; currentPath: string } {
  if (category && model) {
    const categoryPath = `/categories/${category.slug}`;
    return {
      trail: [
        { label: category.label, href: categoryPath },
        { label: model.label, href: null },
      ],
      currentPath: `${categoryPath}/${model.slug}`,
    };
  }
  if (category) return { trail: [{ label: category.label, href: null }], currentPath: `/categories/${category.slug}` };
  if (model) {
    const familyCrumb: Crumb[] = family ? [{ label: family.label, href: `/${family.slug}` }] : [];
    return { trail: [...familyCrumb, { label: model.label, href: null }], currentPath: `/${model.slug}` };
  }
  return { trail: [], currentPath: "/" };
}
