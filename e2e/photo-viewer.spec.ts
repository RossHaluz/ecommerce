import type { APIRequestContext, Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";

// A part on sale with several photos: the counter, the thumbnails and the buy row all have something to show.
const loadPart = async (request: APIRequestContext) => {
  const products = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  return products?.data?.products?.find(
    (p: any) => p.product_name && Number(p.price) > 0 && p.quantity > 0 && p.images?.length >= 3,
  );
};

const openViewer = async (page: Page, slug: string) => {
  await page.goto(`/product/${slug}`);
  await page.getByRole("button", { name: "Збільшити фото" }).first().click();
  return page.getByRole("dialog");
};

test.describe("товар: перегляд фото", () => {
  test("на весь екран — лічильник, стрілки, мініатюри й «Купити» під фото", async ({ page, request }) => {
    const part = await loadPart(request);
    test.skip(!part, "немає товару з ціною, у наявності й з трьома фото");
    const total = part.images.length;

    const viewer = await openViewer(page, part.product_name);
    await expect(viewer.getByText(`1 / ${total}`, { exact: true })).toBeVisible();

    await viewer.getByRole("button", { name: "Наступне фото" }).click();
    await expect(viewer.getByText(`2 / ${total}`, { exact: true })).toBeVisible();

    await viewer.getByRole("button", { name: "Фото 3", exact: true }).click();
    await expect(viewer.getByText(`3 / ${total}`, { exact: true })).toBeVisible();

    // Лише видно, не натискаємо: тест не кладе товар у кошик живого магазину.
    await expect(viewer.getByRole("button", { name: /^Купити/ })).toBeVisible();

    await viewer.getByRole("button", { name: "Закрити" }).click();
    await expect(viewer).toBeHidden();
  });

  test("комп'ютер: стрілки клавіатури гортають по колу, Esc закриває", async ({ page, request, isMobile }) => {
    test.skip(isMobile, "клавіатура — на комп'ютері");
    const part = await loadPart(request);
    test.skip(!part, "немає товару з ціною, у наявності й з трьома фото");
    const total = part.images.length;

    const viewer = await openViewer(page, part.product_name);
    await page.keyboard.press("ArrowRight");
    await expect(viewer.getByText(`2 / ${total}`, { exact: true })).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(viewer.getByText(`${total} / ${total}`, { exact: true })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
  });
});
