import type { Crumb } from "@/lib/breadcrumbs/build-breadcrumb-trail";

interface CatalogCrumbs {
  category?: { label: string; slug: string };
  model?: { label: string; slug: string };
}

/** Ланцюжок сторінки каталогу (без «Головної») і її шлях — для BreadcrumbList. */
export function catalogBreadcrumbTrail({ category, model }: CatalogCrumbs): { trail: Crumb[]; currentPath: string } {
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
  if (model) return { trail: [{ label: model.label, href: null }], currentPath: `/${model.slug}` };
  return { trail: [], currentPath: "/" };
}
