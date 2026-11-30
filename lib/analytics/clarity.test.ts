import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const appended: { src: string; async: boolean }[] = [];

describe("loadClarity", () => {
  beforeEach(() => {
    vi.resetModules();
    appended.length = 0;
    vi.stubGlobal("window", {});
    vi.stubGlobal("navigator", { webdriver: false });
    vi.stubGlobal("document", {
      createElement: () => ({}),
      head: { appendChild: (el: { src: string; async: boolean }) => appended.push(el) },
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("adds the project's script once, async", async () => {
    const { loadClarity, CLARITY_PROJECT_ID } = await import("./clarity");

    loadClarity();
    loadClarity();

    expect(appended).toEqual([{ async: true, src: `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}` }]);
  });

  it("queues calls made before the script arrives", async () => {
    const { loadClarity } = await import("./clarity");

    loadClarity();
    const clarity = (globalThis as any).window.clarity;
    clarity("set", "page_type", "product");

    expect(clarity.q).toEqual([["set", "page_type", "product"]]);
  });

  it("waits for an idle moment when the browser offers one", async () => {
    const idle = vi.fn();
    vi.stubGlobal("window", { requestIdleCallback: idle });
    const { loadClarity } = await import("./clarity");

    loadClarity();

    expect(appended).toHaveLength(0);
    idle.mock.calls[0][0]();
    expect(appended).toHaveLength(1);
  });

  it("stays off for automated browsers, so tests are not recorded as shoppers", async () => {
    vi.stubGlobal("navigator", { webdriver: true });
    const { loadClarity } = await import("./clarity");

    loadClarity();

    expect(appended).toHaveLength(0);
    expect((globalThis as any).window.clarity).toBeUndefined();
  });
});
