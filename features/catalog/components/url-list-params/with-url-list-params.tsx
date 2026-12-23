"use client";

import { Suspense, useCallback, useState, type ReactNode } from "react";
import type { ListParams } from "../../lib/list-params";
import { sameUrlListParams, type UrlListParams } from "../../lib/url-list-params";
import { UrlListParamsSync } from "./url-list-params-sync";

interface WithUrlListParamsProps {
  /** Параметри, для яких сервер відрендерив список. */
  initial: ListParams;
  children: (url: UrlListParams) => ReactNode;
}

/**
 * useSearchParams на кешованій сторінці змушує Next перемалювати в браузері всю свою межу Suspense.
 * Коли межею був список (270 КБ HTML), це одне довге завдання давало TBT 300–400 мс на ПК, тож адресу
 * читає порожній вузол у власній межі, а список гідратується з готового HTML.
 */
export const WithUrlListParams = ({ initial, children }: WithUrlListParamsProps) => {
  const [url, setUrl] = useState<UrlListParams>({ params: initial, search: "" });
  const sync = useCallback((next: UrlListParams) => setUrl((prev) => (sameUrlListParams(prev, next) ? prev : next)), []);

  return (
    <>
      <Suspense fallback={null}>
        <UrlListParamsSync onChange={sync} />
      </Suspense>
      {children(url)}
    </>
  );
};
