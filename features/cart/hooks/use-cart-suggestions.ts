"use client";

import { useQuery } from "@tanstack/react-query";
import { getProductsByModel, getSimilarProducts } from "@/actions/get-data";
import { queryKeys } from "@/lib/query-keys";
import type { Product } from "@/lib/types";
import type { OrderItem } from "@/redux/order/slice";
import { lastAddedSlug, mergeSuggestions, suggestionModel } from "../model/suggestions";

// Запас на «Показати ще» й на те, що частина вже в кошику.
const FETCH = 12;
const FIVE_MINUTES = 5 * 60_000;

/** Схожі для кошика: спершу на останній покладений товар (пара, та сама модель), далі товари в наявності для машини. */
export const useCartSuggestions = (items: OrderItem[] | undefined) => {
  const slug = lastAddedSlug(items);
  const modelName = suggestionModel(items);
  const { data: similar } = useQuery({
    queryKey: queryKeys.cartSimilar(slug ?? ""),
    queryFn: async () => ((await getSimilarProducts(slug ?? "")) ?? []) as Product[],
    enabled: Boolean(slug),
    staleTime: FIVE_MINUTES,
  });
  const { data: byModel } = useQuery({
    queryKey: queryKeys.cartSuggestions(modelName ?? ""),
    queryFn: () => getProductsByModel({ modelName: modelName ?? "", stockStatus: "in_stock", pageSize: FETCH }),
    enabled: Boolean(modelName),
    staleTime: FIVE_MINUTES,
  });
  return mergeSuggestions(similar, byModel?.products, items);
};
