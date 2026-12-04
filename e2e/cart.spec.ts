import { test, expect } from "./fixtures";

/**
 * Перевіряємо те, що бачить користувач, а не де саме лежить стан.
 *
 * Кошик — не серверні дані, тому він лишається в Redux + redux-persist і після
 * Фази 3 (TanStack Query забирає лише товари/категорії/моделі/пошук). Але
 * прив'язуватись до ключів localStorage усе одно не варто: такий тест упав би
 * від будь-якої зміни персисту й дав хибну тривогу замість справжньої регресії.
 */
// Назва кнопки «Кошик: N», а не «перший span із цифрами»: на сторінці товару раніше стоїть артикул.
const cartCounter = (page: import("@playwright/test").Page) =>
  page.getByRole("button", { name: /^Кошик: \d+$/ }).first();
const cartLabel = (count: number) => `Кошик: ${count}`;

/** «Купити» відкриває вікно «Додано в кошик»; поки воно відкрите, шапка з лічильником недоступна — закриваємо. */
const buyAndCloseConfirmation = async (page: import("@playwright/test").Page) => {
  await page.getByRole("button", { name: "Купити" }).first().click();
  const confirmation = page.getByRole("dialog", { name: "Додано в кошик" });
  await expect(confirmation).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(confirmation).toBeHidden();
};

test.describe("кошик", () => {
  test("товар додається — лічильник росте, показується підтвердження", async ({
    page,
    catalog,
  }) => {
    await page.goto(`/product/${catalog.productSlug}`);

    await expect(cartCounter(page)).toHaveAccessibleName(cartLabel(0));

    await buyAndCloseConfirmation(page);

    await expect(cartCounter(page)).toHaveAccessibleName(cartLabel(1));
  });

  /**
   * Охороняє зняття PersistGate (коміт fe21341): гейт прибрали, щоб відновити
   * SSR, а persistStore() лишили — тому кошик мусить далі виживати
   * перезавантаження. Якщо цей тест упаде, персист зламався разом із гейтом.
   */
  test("кошик виживає перезавантаження", async ({ page, catalog }) => {
    await page.goto(`/product/${catalog.productSlug}`);
    await buyAndCloseConfirmation(page);
    await expect(cartCounter(page)).toHaveAccessibleName(cartLabel(1));

    await page.reload();

    await expect(cartCounter(page)).toHaveAccessibleName(cartLabel(1));
  });

  test("доданий товар доходить до чекауту", async ({ page, catalog }) => {
    await page.goto(`/product/${catalog.productSlug}`);
    await buyAndCloseConfirmation(page);
    await expect(cartCounter(page)).toHaveAccessibleName(cartLabel(1));

    await page.goto("/checkout");

    await expect(
      page.getByRole("heading", { name: "Оформлення замовлення" })
    ).toBeVisible();
    // На мобільному підсумок замовлення свернутий, тому перевіряємо наявність:
    // питання тесту — чи товар доїхав до чекауту, а не чи він розгорнутий.
    await expect(
      page.getByText(catalog.productTitle.trim(), { exact: false }).first()
    ).toBeAttached();
  });
});
