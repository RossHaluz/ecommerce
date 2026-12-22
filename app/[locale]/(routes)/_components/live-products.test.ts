import { beforeEach, describe, expect, it, vi } from "vitest";
import React, { createElement } from "react";
import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Адреса після зміни сортування: сервер відрендерив першу сторінку без сортування, тож список вантажиться з клієнта.
const address = { path: "/categories/optyka/q7-4m-2020-2024", query: "sortByPrice=asc" };
const action = vi.fn();

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(address.query),
  usePathname: () => address.path,
  useRouter: () => ({ prefetch: vi.fn() }),
}));
vi.mock("next-intl", () => ({ useTranslations: (ns: string) => (key: string) => `${ns}.${key}` }));
vi.mock("@/actions/get-data", () => ({
  getCategoryByModel: (...args: unknown[]) => action(...args),
  getCategoryDetails: (...args: unknown[]) => action(...args),
  getProductsByModel: (...args: unknown[]) => action(...args),
  getSearchProducts: (...args: unknown[]) => action(...args),
  getAllProducts: (...args: unknown[]) => action(...args),
}));
// Вигляд списку перевіряють його власні тести; тут важливо лише, ЩО йому передали.
vi.mock("./product-list-layout", () => ({
  ProductListLayout: ({ items }: { items: { title: string }[] }) =>
    createElement("ul", null, ...items.map((item) => createElement("li", { key: item.title }, item.title))),
}));
vi.mock("@/features/catalog/components/feature-chips/feature-chips", () => ({ FeatureChips: () => null }));
vi.mock("@/components/not-found-items", () => ({
  default: ({ text }: { text: string }) => createElement("p", null, `NOT_FOUND:${text}`),
}));
vi.mock("@/lib/analytics/gtag", () => ({ trackEvent: vi.fn() }));

import { LiveProducts } from "./live-products";

// Компоненти зібрані класичним JSX (tsconfig: jsx preserve), тож React має бути глобальним.
(globalThis as { React?: typeof React }).React = React;

const shown = { products: [{ id: "1", title: "Фара ліва", product_name: "fara-liva" }], page: 1, totalPages: 3, facets: [] };

const render = (client: QueryClient) =>
  renderToString(
    createElement(
      QueryClientProvider,
      { client },
      createElement(LiveProducts, {
        scope: { categoryId: "optyka", modelId: "q7-4m-2020-2024" },
        firstPage: shown as never,
      }),
    ),
  );

/** Перший рендер ставить запит у кеш, потім він падає — так, як після всіх повторів у браузері. */
async function renderAfterFailedRequest() {
  // retryOnMount: false — інакше другий рендер знову почав би запит замість показати стан після збою.
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, retryOnMount: false } } });
  render(client);
  const [query] = client.getQueryCache().getAll();
  await query.fetch().catch(() => undefined);
  expect(query.state.status).toBe("error");
  return render(client);
}

describe("LiveProducts: request for the list fails", () => {
  // Фігурні дужки обов'язкові: функцію, повернуту з beforeEach, vitest викликає як прибирання.
  beforeEach(() => {
    action.mockReset();
  });

  it("keeps the list and offers a retry when the request is cut off (offline, nginx 502)", async () => {
    action.mockRejectedValue(new TypeError("Failed to fetch"));

    const html = await renderAfterFailedRequest();

    expect(html).toContain("common.loadError");
    expect(html).toMatch(/<button[^>]*>[^<]*common\.retry/);
    expect(html).toContain("Фара ліва");
  });

  it("says the list failed, not «nothing found», when the backend answers with an error", async () => {
    // Server Action ковтає помилку бекенду (orNull) і повертає null.
    action.mockResolvedValue(null);

    const html = await renderAfterFailedRequest();

    expect(html).toContain("common.loadError");
    expect(html).not.toContain("NOT_FOUND:");
  });

  it("still says «nothing found» for a real empty answer", async () => {
    action.mockResolvedValue({ products: [], meta: { page: 1, totalPages: 1 } });

    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(client);
    const [query] = client.getQueryCache().getAll();
    await query.fetch();

    expect(render(client)).toContain("NOT_FOUND:filters.notFoundInCategory");
  });
});
