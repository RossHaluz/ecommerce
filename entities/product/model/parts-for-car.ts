import { orderedCategories, type ProductBreadcrumbsSource } from "./product-breadcrumbs";

/** Деталь не для цієї машини — ведемо до такої ж для неї: найвужча категорія товару × модель, без категорії — уся модель. */
export const partsForCar = (categories: ProductBreadcrumbsSource["categories"], modelName: string) => {
  const category = orderedCategories(categories).at(-1);
  return { category, href: category ? `/categories/${category.category_name}/${modelName}` : `/${modelName}` };
};
