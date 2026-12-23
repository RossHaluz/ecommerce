import { describe, expect, it, vi } from "vitest";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";

const route = vi.hoisted(() => ({ pathname: "/", locale: "uk" }));

// Пререндер кешованої сторінки: адреси ще немає, а шлях — внутрішній, з мовою.
vi.mock("next/navigation", () => ({
  useSearchParams: () => {
    throw Object.assign(new Error("Bail out to client-side rendering: useSearchParams()"), {
      digest: "BAILOUT_TO_CLIENT_SIDE_RENDERING",
    });
  },
  usePathname: () => route.pathname,
  useParams: () => ({ locale: route.locale }),
}));
vi.mock("next-intl", () => ({ useTranslations: (ns: string) => (key: string) => `${ns}.${key}` }));
vi.mock("@/features/catalog", () => ({ useCategories: () => ({ data: [] }) }));

import Breadcrumbs from "./breadcrumb";

(globalThis as { React?: typeof React }).React = React;

const navClass = (pathname: string, locale: string) => {
  Object.assign(route, { pathname, locale });
  const html = renderToString(createElement(Breadcrumbs));
  return html.match(/<nav[^>]*class="([^"]*)"/)?.[1] ?? "";
};

describe("Breadcrumbs in the server render", () => {
  it("is already hidden on the home page, so nothing jumps after hydration", () => {
    expect(navClass("/uk", "uk")).toContain("hidden");
    expect(navClass("/ru", "ru")).toContain("hidden");
  });

  it("stays visible on a list page", () => {
    expect(navClass("/uk/q7", "uk")).not.toContain("hidden");
  });
});
