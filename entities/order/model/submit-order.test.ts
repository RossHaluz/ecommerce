import { describe, expect, it, vi } from "vitest";
import { submitOrder } from "./submit-order";

describe("submitOrder", () => {
  it("шле тіло як є і повертає створене замовлення цілим — його показує сторінка «Дякуємо»", async () => {
    const order = { orderNumber: 1042, createdAt: "2026-10-07" };
    const create = vi.fn().mockResolvedValue(order);
    await expect(submitOrder({ phone: "+380 671 23 45 67" }, create, null)).resolves.toBe(order);
    expect(create).toHaveBeenCalledWith({ phone: "+380 671 23 45 67" });
  });

  it("відвідувач прийшов із реклами — замовлення несе позначку, щоб звіт зарахував його рекламі", async () => {
    const create = vi.fn().mockResolvedValue({ orderNumber: 1043 });
    await submitOrder({ phone: "+380 671 23 45 67" }, create, "google-ads");
    expect(create).toHaveBeenCalledWith({ phone: "+380 671 23 45 67", adSource: "google-ads" });
  });

  it("бекенд не створив замовлення — помилка, а не порожній успіх", async () => {
    await expect(submitOrder({}, vi.fn().mockResolvedValue(null), null)).rejects.toThrow();
  });
});
