import { beforeEach, describe, expect, it, vi } from "vitest";

const post = vi.fn();
vi.mock("@/lib/browser-client", () => ({ default: { post: (...args: unknown[]) => post(...args) } }));
const trackEvent = vi.fn();
vi.mock("@/lib/analytics/gtag", () => ({ trackEvent: (...args: unknown[]) => trackEvent(...args) }));
const browserAdSource = vi.fn(() => null as string | null);
vi.mock("@/lib/analytics/ad-visit", () => ({ browserAdSource: () => browserAdSource() }));
vi.hoisted(() => {
  process.env.STORE_ID = "store-1";
});

import { submitLead } from "./submit-lead";

describe("submitLead", () => {
  beforeEach(() => {
    post.mockReset().mockResolvedValue({});
    trackEvent.mockReset();
    browserAdSource.mockReset().mockReturnValue(null);
  });

  it("каже бекенду, що відвідувач прийшов із реклами Google, і мовчить, якщо ні", async () => {
    browserAdSource.mockReturnValue("google-ads");
    await submitLead({ phone: "+380 67 123 45 67" }, "call_me");
    expect((post.mock.calls[0][1] as FormData).get("source")).toBe("google-ads");

    browserAdSource.mockReturnValue(null);
    await submitLead({ phone: "+380 67 123 45 67" }, "call_me");
    expect((post.mock.calls[1][1] as FormData).get("source")).toBeNull();
  });

  // Регресія: після рефакторингу 2026-09-27 форми слали відносний /call-me/… на адресу сайту — 404.
  it("шле на API через browserClient, а не на адресу сайту", async () => {
    await submitLead({ phone: "+380 67 123 45 67" }, "call_me");

    expect(post).toHaveBeenCalledWith("/call-me/store-1", expect.any(FormData));
  });

  it("не губить опис запчастини з форми VIN", async () => {
    await submitLead({ phone: "+380 67 123 45 67", vinCode: "WAUZZZ4M0KD000000", desc: "фара ліва" }, "vin");

    const body = post.mock.calls[0][1] as FormData;
    expect(body.get("vinCode")).toBe("WAUZZZ4M0KD000000");
    expect(body.get("desc")).toBe("фара ліва");
    expect(trackEvent).toHaveBeenCalledWith("generate_lead", { lead_type: "vin" });
  });

  // Регресія №319: запит ціни без type і товару бекенд записував як «Передзвонити» без деталі.
  it("каже бекенду тип заявки й товар, про ціну якого питають", async () => {
    await submitLead({ phone: "+380 67 123 45 67", desc: "Хочу дізнатися ціну до: накладка", productId: "p-8282" }, "price");

    const body = post.mock.calls[0][1] as FormData;
    expect(body.get("type")).toBe("price");
    expect(body.get("productId")).toBe("p-8282");
  });

  it("заявка без товару не шле порожній productId", async () => {
    await submitLead({ phone: "+380 67 123 45 67" }, "call_me");

    const body = post.mock.calls[0][1] as FormData;
    expect(body.get("type")).toBe("call_me");
    expect(body.has("productId")).toBe(false);
  });

  it("подію заявки шле лише після успішної відправки", async () => {
    post.mockRejectedValue(new Error("500"));

    await expect(submitLead({ phone: "+380 67 123 45 67" }, "call_me")).rejects.toThrow();
    expect(trackEvent).not.toHaveBeenCalled();
  });
});
