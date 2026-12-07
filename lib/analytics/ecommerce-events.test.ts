import { describe, expect, it } from "vitest";
import { merchantOfferId } from "@/entities/product/model/merchant-offer-id";
import { cartEvent, purchaseEvent } from "./ecommerce-events";

const bumper = { article: "8530", product_name: "obvis-sq8-8530", title: "Обвіс SQ8", price: "3500" };
const trim = { article: "", product_name: "nakladka-dverky", title: "Накладка дверки", price: 30, quantity: 2 };

describe("ecommerce-events", () => {
  it("рахує суму з ціни й кількості, ціна з бекенда буває рядком", () => {
    expect(cartEvent([bumper, trim])).toEqual({
      currency: "USD",
      value: 3560,
      items: [
        { item_id: "8530", item_name: "Обвіс SQ8", price: 3500, quantity: 1, google_business_vertical: "retail" },
        { item_id: "nakladka-dverky", item_name: "Накладка дверки", price: 30, quantity: 2, google_business_vertical: "retail" },
      ],
    });
  });

  // Динамічний ремаркетинг зводить переглянуті товари з фідом Merchant за цим id.
  it("називає товар тим самим id, що й фід Merchant", () => {
    expect(cartEvent([bumper]).items[0].item_id).toBe(merchantOfferId(bumper));
  });

  it("рядок кошика (price — сума рядка) рахується за ціною штуки, а не множиться вдруге", () => {
    const cartLine = { ...trim, price: 60, priceForOne: 30 };
    expect(cartEvent([cartLine])).toMatchObject({ value: 60, items: [{ price: 30, quantity: 2 }] });
  });

  it("несе основну категорію й підкатегорію товару, щоб у GA було видно, що продається", () => {
    const withCategories = {
      ...bumper,
      categories: [
        { categoryId: "c2", category: { name: "Бампери", category_name: "bampery", parentId: "c1" } },
        { categoryId: "c1", category: { name: "Кузовні частини", category_name: "kuzovni", parentId: null } },
      ],
    };
    expect(cartEvent([withCategories]).items[0]).toMatchObject({ item_category: "Кузовні частини", item_category2: "Бампери" });
  });

  it("товар зі списку (категорії лише з id) іде без категорії, а не з порожньою", () => {
    const fromList = { ...bumper, categories: [{ categoryId: "c1" }] };
    expect(cartEvent([fromList]).items[0]).not.toHaveProperty("item_category");
  });

  it("покупка несе номер замовлення — без нього GA4 не зведе дохід і задублює повтор", () => {
    expect(purchaseEvent(1042, [bumper], "one_click")).toMatchObject({
      transaction_id: "1042",
      value: 3500,
      currency: "USD",
      checkout_type: "one_click",
    });
  });
});
