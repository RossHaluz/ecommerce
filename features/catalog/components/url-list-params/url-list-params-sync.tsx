"use client";

import { useLayoutEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useListParams } from "../../hooks/use-list-params";
import type { UrlListParams } from "../../lib/url-list-params";

/** Нічого не малює: лише передає адресу нагору. До малювання — щоб після переходу не блимнув старий список. */
export const UrlListParamsSync = ({ onChange }: { onChange: (next: UrlListParams) => void }) => {
  const params = useListParams();
  const search = useSearchParams().toString();
  useLayoutEffect(() => onChange({ params, search }), [params, search, onChange]);
  return null;
};
