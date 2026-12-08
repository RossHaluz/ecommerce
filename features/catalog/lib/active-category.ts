import type { Category } from "@/lib/types";

export interface ActiveCategory {
  /** Категорія першого рівня, яку підсвічуємо й розгортаємо. */
  root?: Category;
  /** Підкатегорія, якщо відкрито її або її підкатегорію. */
  child?: Category;
  /** Третій рівень, як «Решітки радіатора» в «Бампера (комплектуючі)». */
  grandchild?: Category;
}

/** На сторінці підкатегорії розгортаємо її батьків — щоб було видно, де ти і що поруч. */
export const activeCategory = (categories: readonly Category[], slug: string | undefined): ActiveCategory => {
  if (!slug) return {};
  for (const root of categories) {
    if (root.category_name === slug) return { root };
    for (const child of root.children ?? []) {
      if (child.category_name === slug) return { root, child };
      const grandchild = child.children?.find((item) => item.category_name === slug);
      if (grandchild) return { root, child, grandchild };
    }
  }
  return {};
};

export interface ChipsBranch {
  /** Категорія, чиї діти стоять у чипах; без неї — увесь каталог. */
  branch?: Category;
  /** Відкритий чип; без нього активний «Усе в …». */
  current?: Category;
}

/** Чипи показують найглибший відкритий рівень, у якого є діти: сусідів, а не знову весь каталог. */
export const chipsBranch = ({ root, child, grandchild }: ActiveCategory): ChipsBranch => {
  if (grandchild) return { branch: child, current: grandchild };
  if (child?.children?.length) return { branch: child };
  if (root?.children?.length) return { branch: root, current: child };
  return { current: root };
};
