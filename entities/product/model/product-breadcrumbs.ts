import type { Crumb } from "@/lib/breadcrumbs/build-breadcrumb-trail";
import { categoryLabel } from "@/entities/category/model/category-names/localized-category-name";
import { brandedModelName } from "@/lib/seo/model-brand";
import type { ModelLineSlugs } from "@/lib/types";

interface CategoryRef {
  category?: { name: string; category_name: string; parentId?: string | null } | null;
}

interface ModelRef {
  model?: { name?: string; modelName?: string } | null;
}

export interface ProductBreadcrumbsSource {
  title: string;
  categories?: CategoryRef[];
  models?: ModelRef[];
}

type Category = NonNullable<CategoryRef["category"]>;

/** Категорії товару від загальної до вужчої: батьківська (без parentId) перед підкатегорією. */
export function orderedCategories(categories: CategoryRef[] = []): Category[] {
  const cats = categories.map((ref) => ref.category).filter((c): c is Category => Boolean(c));
  return [...cats.filter((c) => !c.parentId), ...cats.filter((c) => c.parentId)];
}

type ModelLine = ModelLineSlugs & { name: string };

/**
 * Ланка моделі: ряд, якщо всі моделі товару — його покоління («Бампери Audi Q7» відповідає запиту, а покоління з
 * роками — ні), інакше єдина модель товару; кілька різних моделей — без ланки.
 */
function modelCrumbTarget(models: ModelRef[], lines: readonly ModelLine[]): { name: string; modelName: string } | null {
  const slugs = models.map((ref) => ref.model?.modelName).filter((slug): slug is string => Boolean(slug));
  const line = slugs.length ? lines.find((l) => slugs.every((slug) => l.generations.some((g) => g.modelName === slug))) : undefined;
  if (line) return line;

  const only = models.length === 1 ? models[0].model : null;
  return only?.name && only.modelName ? { name: only.name, modelName: only.modelName } : null;
}

/**
 * Шлях з даних самого товару, а не з ?from=: Google приходить без параметра і
 * раніше бачив лише назву. Головну додає той, хто рендерить (іконка / JSON-LD).
 */
export function buildProductBreadcrumbs(
  { title, categories = [], models = [] }: ProductBreadcrumbsSource,
  locale: string,
  lines: readonly ModelLine[] = [],
): Crumb[] {
  const ordered = orderedCategories(categories);
  const trail: Crumb[] = ordered.map((c) => ({ label: categoryLabel(c, locale), href: `/categories/${c.category_name}` }));

  const leaf = ordered.at(-1);
  const model = modelCrumbTarget(models, lines);
  if (leaf && model) {
    trail.push({ label: brandedModelName(model.name), href: `/categories/${leaf.category_name}/${model.modelName}` });
  }

  return [...trail, { label: title, href: null }];
}
