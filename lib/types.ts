export interface Product {
  id: string;
  title: string;
  price: string;
  quantity: number;
  article: string;
  product_name: string;
  /** Не завжди присутній (список товарів не тягне його) — тому опційний;
   *  сторінка товару отримує повний запис і читає його. */
  description?: string;
  models: {
    model: Model;
  }[];
  /** `category` приходить лише в деталях товару (бекенд робить include), у списках — тільки id. */
  categories?: {
    categoryId: string;
    category?: { name: string; category_name: string; parentId?: string | null } | null;
  }[];
  catalog_number: string;
  images: {
    id: string;
    url: string;
    /** Pixels; null until the backend has measured an older photo. */
    width?: number | null;
    height?: number | null;
  }[];
  /** Архів = продано (оператор, 2026-10-18). Приходить у деталях товару; списки віддають лише непродані. */
  isArchived?: boolean;
  /** Коли продано (ISO); немає в товарів у продажу й проданих до 2026-11-30. */
  archivedAt?: string | null;
  condition?: "used" | "new";
}

export interface Model {
  id: string;
  name: string;
  modelName: string;
  /** Товари в продажу; є лише у списку моделей. */
  _count?: { products: number };
  /** Є лише в деталях моделі: у ряду (/q7) — його покоління, у покоління — ряд, до якого воно належить. */
  generations?: ModelLink[] | null;
  family?: ModelLink | null;
}

export interface ModelLink {
  name: string;
  modelName: string;
}

/** Ряд (/q7) і його покоління — відповідь /model/:storeId/families. */
export interface ModelLine extends ModelLink {
  generations: ModelLink[];
}

/** Те, що з ряду треба, щоб зіставити його з моделями товару чи сторінки. */
export type ModelLineSlugs = Pick<ModelLine, "modelName"> & { generations: Pick<ModelLink, "modelName">[] };

export interface Meta {
  page: number;
  totalPages: number;
  /** Всього товарів у списку: totalProducts у моделі, totalItem у категорії. */
  totalProducts?: number;
  totalItem?: number;
}
export interface Category {
  id: string;
  name: string;
  category_name: string;
  parentId: string | null;
  children?: Category[];
}

/** Те, що бекенд віддає після створення замовлення. */
export interface CreatedOrder {
  id: string;
  orderNumber: number;
  totalPrice: number;
  [key: string]: unknown;
}

/** Форма, яку віддає /search/suggestions — вужча за Product. */
export interface SearchResultItem {
  id: string;
  title: string;
  price: string;
  article: string;
  catalog_number: string;
  product_name: string;
  images: {
    id: string;
    url: string;
  }[];
}
