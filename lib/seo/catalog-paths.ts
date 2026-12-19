/** Поля товару, з яких видно, де він показується в каталозі. */
export interface CatalogPlacement {
  categories?: { categoryId: string }[];
  models: { model?: { modelName?: string } | null }[];
}

export interface CategoryNode {
  id: string;
  category_name: string;
  children?: CategoryNode[];
}

/** Кожна категорія дерева на будь-якій глибині, батько перед дітьми. */
export const flattenCategories = <T extends CategoryNode>(categories: readonly T[]): T[] =>
  categories.flatMap((category) => [category, ...flattenCategories((category.children ?? []) as T[])]);

const modelSlugs = (product: CatalogPlacement) =>
  product.models
    .map((item) => item.model?.modelName)
    .filter((slug): slug is string => Boolean(slug));

const categorySlugById = (categories: CategoryNode[]) =>
  new Map(flattenCategories(categories).map((category) => [category.id, category.category_name]));

const unique = (paths: string[]) => Array.from(new Set(paths));

/** Як і бекенд, рахуємо лише пряму прив'язку товару до категорії: батьківська не успадковує товари підкатегорій. */
const categorySlugsOf = (slugById: Map<string, string>, product: CatalogPlacement) =>
  (product.categories ?? []).map(({ categoryId }) => slugById.get(categoryId)).filter((slug): slug is string => Boolean(slug));

/** Пари «категорія + модель», де стоїть товар. */
export const categoryModelPathsOf = (categories: CategoryNode[]) => {
  const slugById = categorySlugById(categories);
  return (product: CatalogPlacement): string[] =>
    categorySlugsOf(slugById, product).flatMap((categorySlug) =>
      modelSlugs(product).map((modelSlug) => `/categories/${categorySlug}/${modelSlug}`)
    );
};

/** Сторінки категорій, де стоїть товар. */
export const categoryPathsOf = (categories: CategoryNode[]) => {
  const slugById = categorySlugById(categories);
  return (product: CatalogPlacement): string[] => categorySlugsOf(slugById, product).map((slug) => `/categories/${slug}`);
};

export const modelPathsOf = (product: CatalogPlacement): string[] => modelSlugs(product).map((slug) => `/${slug}`);

/** Пари «категорія + модель», де є хоча б один товар. */
export function categoryModelPaths(products: CatalogPlacement[], categories: CategoryNode[]): string[] {
  return unique(products.flatMap(categoryModelPathsOf(categories)));
}

/** Сторінки моделей, у яких є хоча б один товар. */
export function modelPaths(products: CatalogPlacement[]): string[] {
  return unique(products.flatMap(modelPathsOf));
}
