import { beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({ fetchProducts: vi.fn() }));
vi.mock("@/lib/api", () => api);

import { ApiError } from "@/lib/api/http";
import { loadHomeProducts } from "./load-home-products";

describe("loadHomeProducts", () => {
  beforeEach(() => {
    api.fetchProducts.mockReset();
  });

  it("asks for the page the metadata and the page share", async () => {
    const parts = { products: [{ id: "p1" }], meta: { totalPages: 62 } };
    api.fetchProducts.mockResolvedValue(parts);
    await expect(loadHomeProducts(29)).resolves.toBe(parts);
    expect(api.fetchProducts).toHaveBeenCalledWith({ pageSize: 52, page: "29" });
  });

  it("throws on a backend outage instead of an empty catalogue the cache would keep", async () => {
    const outage = new ApiError(500, "/product/x");
    api.fetchProducts.mockRejectedValue(outage);
    await expect(loadHomeProducts(1)).rejects.toBe(outage);
  });
});
