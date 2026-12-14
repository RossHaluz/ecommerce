"use client";

import { useCallback } from "react";
import { useLocale } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { localizeCategoryTree } from "@/entities/category/model/category-names/localized-category-name";
import type { Category } from "@/lib/types";
import { categoriesQuery } from "../queries";

/** Один мережевий запит на всіх споживачів — TanStack дедуплікує ключ; мову накладаємо поверх кешу. */
export const useCategories = () => {
  const locale = useLocale();
  const select = useCallback((categories: Category[]) => localizeCategoryTree(categories, locale), [locale]);
  return useQuery({ ...categoriesQuery, select });
};
