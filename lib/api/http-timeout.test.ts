import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ cookies: () => ({ get: () => undefined }) }));

// A backend that accepted the connection and went silent (OOM 21.12): only an abort ends the wait.
const hangingFetch = vi.fn((_url: string, init?: RequestInit) =>
  new Promise<Response>((_, reject) => {
    init?.signal?.addEventListener("abort", () => reject(init.signal?.reason ?? new Error("aborted")));
  }),
);

const loadHttp = async () => {
  vi.resetModules();
  vi.stubEnv("BACKEND_URL", "http://backend.test");
  return import("./http");
};

describe("request: backend that never answers", () => {
  beforeEach(() => {
    hangingFetch.mockClear();
    vi.stubGlobal("fetch", hangingFetch);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  // Real time, not fake timers: AbortSignal.timeout runs on Node's own timers.
  it("a GET gives up after about 8 seconds instead of holding the render", async () => {
    const { request } = await loadHttp();
    const started = Date.now();

    await expect(request("/product/store")).rejects.toBeDefined();

    const waited = Date.now() - started;
    expect(waited).toBeGreaterThanOrEqual(7_500);
    expect(waited).toBeLessThan(10_000);
  }, 15_000);

  it("a timeout is a 504 failure, not «not found»: the page throws and ISR keeps the last good copy", async () => {
    const { request, ApiError } = await loadHttp();
    const { notFoundOn404 } = await import("./not-found-on-404");

    const error = await request("/product/store", { timeoutMs: 50 }).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(ApiError);
    expect((error as InstanceType<typeof ApiError>).status).toBe(504);
    expect(() => notFoundOn404(error)).toThrow(error as Error);
  });

  it("a POST is never cut by default: the order may already be saved, a retry would place it twice", async () => {
    const { request } = await loadHttp();

    void request("/order", { method: "POST", body: { id: 1 } }).catch(() => undefined);

    expect(hangingFetch.mock.calls[0][1]?.signal).toBeUndefined();
  });
});
