import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const appended: { src: string; async: boolean }[] = [];

const commands = () =>
  ((globalThis as any).window.dataLayer as IArguments[]).map((args) => Array.from(args));

describe("gtag", () => {
  beforeEach(() => {
    vi.resetModules();
    appended.length = 0;
    vi.stubGlobal("window", {});
    // Node 18 не має глобального navigator — без нього тести падали, а не перевіряли.
    vi.stubGlobal("navigator", { webdriver: false });
    vi.stubGlobal("document", {
      createElement: () => ({}),
      head: { appendChild: (el: { src: string; async: boolean }) => appended.push(el) },
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loads the GA script once and configures GA and the Google Ads remarketing tag", async () => {
    const { loadAnalytics, GA_MEASUREMENT_ID, GOOGLE_ADS_ID } = await import("./gtag");

    loadAnalytics();
    loadAnalytics();

    expect(appended).toHaveLength(1);
    expect(appended[0].src).toContain(`id=${GA_MEASUREMENT_ID}`);
    expect(appended[0].async).toBe(true);
    expect(commands()).toEqual([
      ["js", expect.any(Date)],
      ["config", GA_MEASUREMENT_ID],
      ["config", GOOGLE_ADS_ID],
    ]);
  });

  it("queues an event even before the first interaction — nothing is lost", async () => {
    const { trackEvent, GA_MEASUREMENT_ID, GOOGLE_ADS_ID } = await import("./gtag");

    trackEvent("add_to_cart", { item_id: "p1" });

    expect(appended).toHaveLength(1);
    expect(commands()).toEqual([
      ["js", expect.any(Date)],
      ["config", GA_MEASUREMENT_ID],
      ["config", GOOGLE_ADS_ID],
      ["event", "add_to_cart", { item_id: "p1" }],
    ]);
  });

  it("starts the queue at once but appends the heavy script later, when idle", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("window", {
      setTimeout: (fn: () => void, ms: number) => setTimeout(fn, ms),
      requestIdleCallback: (fn: () => void) => setTimeout(fn, 0),
    });
    const { loadAnalytics } = await import("./gtag");

    loadAnalytics();
    expect(commands()).toHaveLength(3);
    expect(appended).toHaveLength(0);

    vi.runAllTimers();
    expect(appended).toHaveLength(1);
    vi.useRealTimers();
  });

  it("відкладена подія не тягне скрипт, а йде після config на першу дію", async () => {
    const { trackDeferredEvent, loadAnalytics, GA_MEASUREMENT_ID, GOOGLE_ADS_ID } = await import("./gtag");

    trackDeferredEvent("view_item", { value: 1 });
    expect(appended).toHaveLength(0);
    expect((globalThis as any).window.dataLayer).toBeUndefined();

    loadAnalytics();
    expect(commands()).toEqual([
      ["js", expect.any(Date)],
      ["config", GA_MEASUREMENT_ID],
      ["config", GOOGLE_ADS_ID],
      ["event", "view_item", { value: 1 }],
    ]);
  });

  it("автотест (navigator.webdriver) не вантажить скрипт і не шле подій", async () => {
    vi.stubGlobal("navigator", { webdriver: true });
    const { loadAnalytics, trackEvent } = await import("./gtag");

    loadAnalytics();
    trackEvent("add_to_cart", { item_id: "p1" });

    expect(appended).toHaveLength(0);
    expect((globalThis as any).window.dataLayer).toBeUndefined();
  });

  it("pushes Arguments objects, as gtag.js requires", async () => {
    const { trackEvent } = await import("./gtag");

    trackEvent("purchase", {});

    const entries = (globalThis as any).window.dataLayer;
    expect(Object.prototype.toString.call(entries[0])).toBe("[object Arguments]");
  });
});
