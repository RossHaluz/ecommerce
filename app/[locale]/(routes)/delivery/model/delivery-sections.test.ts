import { describe, expect, it } from "vitest";
import uk from "@/messages/uk.json";
import pl from "@/messages/pl.json";
import { buildDeliverySections } from "./delivery-sections";

describe("buildDeliverySections", () => {
  const [delivery, , payment] = buildDeliverySections(uk.deliveryPage, uk.checkout);

  it("lists every delivery option the checkout offers, with its cost", () => {
    expect(delivery.items).toHaveLength(Object.keys(uk.checkout.delivery).length);
    expect(delivery.items).toContain(
      "Самовивіз у Хмельницькому: вул. Молодіжна, 15/1 · Пн–Пт 9:00–18:00, Сб 10:00–15:00 · безкоштовно",
    );
    expect(delivery.items?.[0]).toBe("Нова пошта — відділення або поштомат: вартість за тарифами Нової пошти");
  });

  it("lists every payment option the checkout offers", () => {
    expect(payment.items).toEqual([
      "При отриманні у Новій пошті: накладений платіж; комісію за переказ бере Нова пошта",
      "На картку після підтвердження: менеджер підтвердить наявність і надішле реквізити",
    ]);
  });

  it("builds the same sections for the Polish page", () => {
    const sections = buildDeliverySections(pl.deliveryPage, pl.checkout);
    expect(sections.map((s) => Boolean(s.title))).toEqual([true, true, true, true, true, true]);
    expect(sections[0].items).toHaveLength(Object.keys(pl.checkout.delivery).length);
  });
});
