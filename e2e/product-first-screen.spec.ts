import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";

// Clarity, 7 днів: 43% відвідувачів із реклами йшли з першого екрана, а назва деталі була під фото — нижче нього.
// Pixel 5 проєкту вищий за типовий iPhone, і на ньому проблему не видно.
test.use({ viewport: { width: 375, height: 667 } });

test("телефон: назва деталі видна на першому екрані, над панеллю «Купити»", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "перший екран телефона");
  const data = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  const product = data?.data?.products?.find((p: any) => p.product_name && Number(p.quantity) > 0);
  test.skip(!product, "у вибірці немає товару в наявності");

  await page.goto(`/product/${product.product_name}`);
  const bar = page.getByTestId("sticky-buy-bar");
  await expect(bar).toBeVisible();

  const [headingBottom, barTop] = await Promise.all([
    page.locator("h1").evaluate((el) => el.getBoundingClientRect().bottom),
    // Від висоти екрана, а не з rect: панель ще може виїжджати анімацією translate-y.
    bar.evaluate((el) => innerHeight - (el as HTMLElement).offsetHeight),
  ]);
  expect(headingBottom).toBeLessThanOrEqual(barTop);
});

// Clarity, 2026-12-07: половина не гортала до повного блоку довіри під «Купити» (~1000 px на iPhone).
test("телефон: огляд, повернення й VIN видно на першому екрані, над панеллю «Купити»", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "перший екран телефона");
  const data = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  const product = data?.data?.products?.find((p: any) => p.product_name && Number(p.quantity) > 0);
  test.skip(!product, "у вибірці немає товару в наявності");

  await page.goto(`/product/${product.product_name}`);
  const bar = page.getByTestId("sticky-buy-bar");
  await expect(bar).toBeVisible();
  const strip = page.getByText("Повернення 14 днів", { exact: true });
  await expect(strip).toBeVisible();

  const [stripBottom, barTop] = await Promise.all([
    strip.evaluate((el) => el.getBoundingClientRect().bottom),
    bar.evaluate((el) => innerHeight - (el as HTMLElement).offsetHeight),
  ]);
  expect(stripBottom).toBeLessThanOrEqual(barTop);
});

test.describe("комп'ютер", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("короткого рядка довіри немає — повний блок і так на першому екрані", async ({ page, request }, testInfo) => {
    test.skip(testInfo.project.name !== "desktop", "лише комп'ютер");
    const data = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
    const product = data?.data?.products?.find((p: any) => p.product_name && Number(p.quantity) > 0);
    test.skip(!product, "у вибірці немає товару в наявності");

    await page.goto(`/product/${product.product_name}`);
    await expect(page.getByText("Повернення 14 днів", { exact: true })).toBeHidden();
  });
});
