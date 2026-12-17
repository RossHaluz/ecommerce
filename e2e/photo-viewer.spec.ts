import type { APIRequestContext, Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";
// The live shop's cart is real: a test that buys runs only against a local build.
const LIVE = (process.env.E2E_BASE_URL ?? "").includes("audiparts.com.ua");

// A part on sale with several photos: the counter, the thumbnails and the buy row all have something to show.
const loadPart = async (request: APIRequestContext, fits: (p: any) => boolean = () => true) => {
  const products = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  return products?.data?.products?.find(
    (p: any) => p.product_name && Number(p.price) > 0 && p.quantity > 0 && p.images?.length >= 3 && fits(p),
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

    // Дотик спершу затемнює екран, а діалог монтується слідом: після закриття над фото не має лишитись нічого.
    await page.getByRole("button", { name: "Збільшити фото" }).first().click();
    await expect(viewer.getByText(`1 / ${total}`, { exact: true })).toBeVisible();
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

  test("остання штука куплена з-під фото — там посилання «У кошику» в один рядок", async ({ page, request }) => {
    test.skip(LIVE, "на живому сайті в кошик не кладемо");
    const part = await loadPart(request, (p) => p.quantity === 1);
    test.skip(!part, "немає товару в одному екземплярі з ціною й трьома фото");

    const viewer = await openViewer(page, part.product_name);
    await viewer.getByRole("button", { name: /^Купити/ }).click();
    const added = page.getByRole("dialog", { name: "Додано в кошик" });
    await expect(added).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(added).toBeHidden();

    const inCart = viewer.getByRole("link", { name: "У кошику", exact: true });
    await expect(inCart).toBeVisible();
    // The long «У кошику · перейти» wrapped to two cramped lines in this narrow row; count the label's line boxes.
    const lines = await inCart.evaluate((link) => {
      const label = document.createRange();
      label.selectNodeContents(Array.from(link.childNodes).find((node) => node.nodeType === Node.TEXT_NODE)!);
      return new Set(Array.from(label.getClientRects(), (rect) => Math.round(rect.top))).size;
    });
    expect(lines).toBe(1);
  });
});
