import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
}));

const api = vi.hoisted(() => ({ fetchModelDetails: vi.fn(), fetchProductsByModel: vi.fn() }));
vi.mock("@/lib/api", () => api);

import { ApiError } from "@/lib/api/http";
import { loadModelPage } from "./load-model-page";

const model = { name: "Q7" };
const parts = { products: [{ id: "p1" }], meta: { totalPages: 3 } };

describe("loadModelPage", () => {
  beforeEach(() => {
    api.fetchModelDetails.mockReset().mockResolvedValue(model);
    api.fetchProductsByModel.mockReset().mockResolvedValue(parts);
  });

  it("loads the model and its parts, asking for the page both callers share", async () => {
    await expect(loadModelPage("q7", 2)).resolves.toEqual([model, parts]);
    expect(api.fetchProductsByModel).toHaveBeenCalledWith("q7", { pageSize: 52, page: "2" });
  });

  it("is a 404 for an address that is no model (/about-us)", async () => {
    api.fetchModelDetails.mockRejectedValue(new ApiError(404, "/model/x/about-us"));
    await expect(loadModelPage("about-us", 1)).rejects.toThrow("NEXT_NOT_FOUND");
  });

  it("throws when the parts fail to load instead of an empty model page the cache would keep", async () => {
    const outage = new ApiError(502, "/product/x/model/q7");
    api.fetchProductsByModel.mockRejectedValue(outage);
    await expect(loadModelPage("q7", 1)).rejects.toBe(outage);
  });
});
