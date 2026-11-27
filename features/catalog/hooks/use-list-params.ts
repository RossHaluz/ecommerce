"use client";

import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { parseListParams } from "../lib/list-params";

/**
 * Єдине місце, що читає параметри списку з адреси. Сторінки їх не читають:
 * інакше Next рендерить їх на кожен запит і забороняє кеш (no-store).
 * Потребує <Suspense> вище по дереву.
 */
export const useListParams = () => {
  const query = useSearchParams();
  const pathname = usePathname();
  return useMemo(() => parseListParams(query, pathname), [query, pathname]);
};
