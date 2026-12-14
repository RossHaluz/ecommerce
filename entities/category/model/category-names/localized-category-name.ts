import { formatCategoryName } from "@/lib/seo/format-category-name";
import { CATEGORY_NAMES_PL } from "./category-names.pl";
import { CATEGORY_NAMES_RU } from "./category-names.ru";

// У базі назви категорій лише українською; без перекладу інша мова показувала б назву з бази в title.
const CATEGORY_NAMES: Record<string, Record<string, string>> = {
  pl: CATEGORY_NAMES_PL,
  ru: CATEGORY_NAMES_RU,
};

interface CategoryNameInput {
  slug: string;
  name: string;
  locale: string;
}

/** Назва категорії мовою сторінки; нова категорія без перекладу лишається з назвою з бази. */
export const localizedCategoryName = ({ slug, name, locale }: CategoryNameInput) =>
  translatedCategoryName(slug, locale) || formatCategoryName(name);

/** Лише переклад, без запасної назви з бази: там, де відомий тільки slug з адреси. */
export const translatedCategoryName = (slug: string, locale: string): string | undefined => CATEGORY_NAMES[locale]?.[slug];

interface NamedCategory {
  name: string;
  category_name: string;
}

export const categoryLabel = (category: NamedCategory, locale: string) =>
  localizedCategoryName({ slug: category.category_name, name: category.name, locale });

type CategoryNode = NamedCategory & { children?: CategoryNode[] };

/** Дерево з API мовою сторінки: меню, футер і сайдбар беруть назви звідси, а не кожен окремо. */
export const localizeCategoryTree = <T extends CategoryNode>(categories: T[], locale: string): T[] =>
  categories.map((category) => ({
    ...category,
    name: categoryLabel(category, locale),
    ...(category.children && { children: localizeCategoryTree(category.children, locale) }),
  }));
