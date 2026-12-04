import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";

test("телефон: панель «Купити» видно, поки головна кнопка нижче першого екрана", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "панель лише на телефоні");
  const data = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  const product = data?.data?.products?.find((p: any) => p.product_name && Number(p.quantity) > 0);
  test.skip(!product, "у вибірці немає товару в наявності");

  await page.goto(`/product/${product.product_name}`);
  const bar = page.getByTestId("sticky-buy-bar");
  const mainCta = page.locator("#main-buy-cta");

  const ctaNotFullyShown = await mainCta.evaluate((el) => el.getBoundingClientRect().bottom > innerHeight);
  if (ctaNotFullyShown) await expect(bar).toBeVisible();
  await mainCta.scrollIntoViewIfNeeded();
  await expect(bar).toBeHidden();
});
