import { describe, expect, it, vi } from "vitest";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Так поводиться useSearchParams, коли Next пререндерить кешовану сторінку: адреси ще немає.
vi.mock("next/navigation", () => ({
  useSearchParams: () => {
    throw Object.assign(new Error("Bail out to client-side rendering: useSearchParams()"), {
      digest: "BAILOUT_TO_CLIENT_SIDE_RENDERING",
    });
  },
  usePathname: () => "/",
}));
vi.mock("@/i18n/routing", () => ({ usePathname: () => "/", useRouter: () => ({ push: vi.fn() }) }));
vi.mock("next-intl", () => ({ useTranslations: (ns: string) => (key: string) => `${ns}.${key}` }));
vi.mock("@/actions/get-data", () => ({ getAllProducts: vi.fn() }));
vi.mock("@/lib/analytics/gtag", () => ({ trackEvent: vi.fn() }));
vi.mock("./product-list-layout", () => ({
  ProductListLayout: ({ items }: { items: { title: string }[] }) =>
    createElement("ul", null, ...items.map((item) => createElement("li", { key: item.title }, item.title))),
}));

import Products from "./products";

(globalThis as { React?: typeof React }).React = React;

const render = () =>
  renderToString(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(Products, {
        products: [{ id: "1", title: "Фара ліва", product_name: "fara-liva" }] as never,
        page: 1,
        totalPages: 3,
        facets: [{ key: "left", count: 2 }] as never,
      }),
    ),
  );

/** Те, що браузер викидає й малює заново: вміст меж, які сервер позначив `<!--$!-->`. */
const clientRendered = (html: string) => (html.match(/<!--\$!-->[\s\S]*?<!--\/\$-->/g) ?? []).join("");

describe("Products on a cached page", () => {
  it("puts the server list into the HTML outside every boundary the browser re-renders", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    const html = render();

    expect(html).toContain("Фара ліва");
    expect(clientRendered(html)).not.toContain("Фара ліва");
  });
});
