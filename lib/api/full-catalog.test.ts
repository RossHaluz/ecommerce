import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: () => ({ get: () => undefined }) }));

const okFetch = vi.fn(
  async (_url: string, _init?: RequestInit & { next?: { revalidate?: number } }) =>
    new Response(JSON.stringify({ data: { products: [{ id: "p1" }], meta: {} } })),
);

const loadProducts = async () => {
  vi.resetModules();
  vi.stubEnv("BACKEND_URL", "http://backend.test");
  vi.stubGlobal("fetch", okFetch);
  return import("./products");
};

describe("getFullCatalog", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    okFetch.mockClear();
  });

  // 24.12: ~18 MB built in 5.5–8.4 s on the one CPU, so the 8 s page cut turned two sitemaps into 500s.
  it("allows far more than the 8 s page cut", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const { getFullCatalog } = await loadProducts();

    await getFullCatalog();

    expect(timeout).toHaveBeenCalledTimes(1);
    expect(timeout.mock.calls[0][0]).toBeGreaterThanOrEqual(30_000);
  });

  it("asks for every product in one page", async () => {
    const { getFullCatalog } = await loadProducts();

    const catalog = await getFullCatalog();

    const url = new URL(String(okFetch.mock.calls[0][0]));
    expect(Number(url.searchParams.get("pageSize"))).toBeGreaterThanOrEqual(10_000);
    expect(catalog?.products).toHaveLength(1);
  });

  // 23.12: a 300 s TTL here made the hourly sitemap and feed routes rebuild the 18 MB every 5 minutes.
  it("caches as long as the sitemap and feed routes do", async () => {
    const { getFullCatalog } = await loadProducts();

    await getFullCatalog();

    expect(okFetch.mock.calls[0][1]?.next?.revalidate).toBe(3600);
  });
});
