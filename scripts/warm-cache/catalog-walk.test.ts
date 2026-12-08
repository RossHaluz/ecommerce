import os from "node:os";
import { afterEach, describe, expect, it, vi } from "vitest";
import { catalogPages, warm } from "./catalog-walk.mjs";

const listResponse = (products: unknown[], totalPages: number) =>
  new Response(JSON.stringify({ data: { products, meta: { totalPages } } }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("catalogPages", () => {
  it("walks every page the API reports", async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(listResponse([{ id: 1 }], 2)).mockResolvedValueOnce(listResponse([{ id: 2 }], 2));
    vi.stubGlobal("fetch", fetchMock);

    const pages = [];
    for await (const page of catalogPages("http://api", "store")) pages.push(page);

    expect(pages.map((p) => p.products)).toEqual([[{ id: 1 }], [{ id: 2 }]]);
    expect(fetchMock).toHaveBeenLastCalledWith("http://api/api/product/store?page=2&pageSize=100");
  });

  it("stops with an error when the API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 500 })));
    await expect(catalogPages("http://api", "store").next()).rejects.toThrow("product list page 1: 500");
  });
});

describe("warm", () => {
  it("reports Next's cache state, or the status when there is none", async () => {
    vi.spyOn(os, "loadavg").mockReturnValue([0.5, 0.5, 0.5]);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValueOnce(new Response("x", { headers: { "x-nextjs-cache": "MISS" } })).mockResolvedValueOnce(new Response("", { status: 404 })),
    );
    expect(await warm("http://site/a")).toBe("MISS");
    expect(await warm("http://site/b")).toBe("404");
  });
});
