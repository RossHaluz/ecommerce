import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

/**
 * Колись слайдер схожих на Swiper до ініціалізації мав слайди на всю ширину, і футер підстрибував (CLS 0,17).
 * Тепер блок — CSS-стрічка без JS; тест стереже, щоб розкладка без JS і після гідратації лишалась тією самою.
 */
const similarLayout = (page: Page) =>
  page.evaluate(() => {
    const blocks = document.querySelectorAll("section:has(> ul > li > article)");
    const block = blocks[blocks.length - 1];
    const card = block?.querySelector("li");
    if (!block || !card) return null;
    return {
      cardWidth: Math.round(card.getBoundingClientRect().width),
      blockHeight: Math.round(block.getBoundingClientRect().height),
    };
  });

test("схожі товари не змінюють розкладку після JS", async ({
  browser,
  page,
  catalog,
  baseURL,
}) => {
  const url = `/product/${catalog.productSlug}`;
  const viewport = page.viewportSize()!;

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport, baseURL });
  const ssrPage = await noJs.newPage();
  await ssrPage.goto(url);
  const ssr = await similarLayout(ssrPage);
  await noJs.close();

  await page.goto(url);
  await page.waitForLoadState("networkidle");
  const hydrated = await similarLayout(page);

  expect(ssr, "блок схожих має бути в SSR-HTML").not.toBeNull();
  expect(Math.abs(ssr!.cardWidth - hydrated!.cardWidth)).toBeLessThanOrEqual(2);
  expect(Math.abs(ssr!.blockHeight - hydrated!.blockHeight)).toBeLessThanOrEqual(2);
});

// Гривні під ціною: курс міг потрапити в кеш раніше, ніж гідратувався список, і картка розходилась із SSR.
const HYDRATION_ERROR = /did not match|Hydration failed|Minified React error #(418|423|425)/;

test("головна гідратується без розбіжностей із SSR", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && HYDRATION_ERROR.test(message.text())) errors.push(message.text().slice(0, 200));
  });

  await page.goto("/");
  await page.waitForLoadState("networkidle");

  expect(errors).toEqual([]);
});
