import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";
const CHAT_BUTTON = { name: "Зв'язатися з нами" };

// 24.12 власник: на телефоні кнопка чату й плашка Telegram лягали на нижнє меню, VIN-форму й кнопки товару.
test.describe("плаваючі шари", () => {
  test("кнопка чату не лягає на VIN-форму на телефоні, а на комп'ютері лишається", async ({ page }, testInfo) => {
    await page.goto("/vin");
    const chat = page.getByRole("button", CHAT_BUTTON);
    if (testInfo.project.name === "mobile") await expect(chat).toBeHidden();
    else await expect(chat).toBeVisible();
  });

  test("на сторінці моделі кнопка чату є й на телефоні", async ({ page }) => {
    await page.goto("/q7");
    await expect(page.getByRole("button", CHAT_BUTTON)).toBeVisible();
  });

  test("телефон: на товарі немає кнопки чату, а низ футера не ховається під панеллю «Купити»", async ({ page, request }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "панель лише на телефоні");
    const data = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
    const product = data?.data?.products?.find((p: any) => p.product_name && Number(p.quantity) > 0 && Number(p.price) > 0);
    test.skip(!product, "у вибірці немає товару в наявності з ціною");

    await page.goto(`/product/${product.product_name}`);
    await expect(page.getByRole("button", CHAT_BUTTON)).toBeHidden();

    // Схожі товари й відгуки догружаються під час прокрутки — гортаємо, доки сторінка не перестане рости.
    await expect
      .poll(() =>
        page.evaluate(() => {
          window.scrollTo(0, document.documentElement.scrollHeight);
          return Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
        }),
      )
      .toBe(true);
    const bar = page.getByTestId("sticky-buy-bar");
    await expect(bar).toBeVisible();
    const barTop = await bar.evaluate((el) => el.getBoundingClientRect().top);
    const footerContentBottom = await page
      .locator("footer > div")
      .last()
      .evaluate((el) => el.getBoundingClientRect().bottom);
    expect(footerContentBottom).toBeLessThanOrEqual(barTop);
  });
});
