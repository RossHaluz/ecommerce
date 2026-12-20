import type { APIRequestContext } from "@playwright/test";
import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";

const isNoindex = (html: string) =>
  /<meta name="robots" content="[^"]*noindex/.test(html);

const modelWithParts = async (request: APIRequestContext): Promise<string> => {
  const { data } = await (await request.get(`${API}/api/product/${STORE_ID}`)).json();
  return data.products.find((p: any) => p.models?.[0]?.model?.modelName).models[0].model.modelName;
};

test.describe("індексація сторінок «категорія + модель»", () => {
  test("пара з товарами індексується", async ({ request }) => {
    const { data } = await (await request.get(`${API}/api/product/${STORE_ID}`)).json();
    const product = data.products.find(
      (p: any) => p.categories?.length && p.models?.[0]?.model?.modelName
    );
    const { data: categories } = await (
      await request.get(`${API}/api/category/${STORE_ID}`)
    ).json();
    const all = categories.flatMap((c: any) => [c, ...(c.children ?? [])]);
    const category = all.find((c: any) => c.id === product.categories[0].categoryId);

    const html = await (
      await request.get(`/categories/${category.category_name}/${product.models[0].model.modelName}`)
    ).text();

    expect(isNoindex(html)).toBe(false);
  });

  test("порожня пара має noindex", async ({ request }) => {
    const { data: models } = await (await request.get(`${API}/api/model/${STORE_ID}`)).json();
    let emptyPath: string | undefined;

    for (const model of models) {
      if (!model.modelName) continue;
      const body = await (
        await request.get(`${API}/api/category/${STORE_ID}/aksesuary/${model.modelName}`)
      ).json();
      if (body?.data?.products?.length === 0) {
        emptyPath = `/categories/aksesuary/${model.modelName}`;
        break;
      }
    }

    expect(emptyPath, "не знайшлося порожньої пари в «Аксесуарах»").toBeTruthy();
    expect(isNoindex(await (await request.get(emptyPath!)).text())).toBe(true);
  });
});

test("перемикач мови веде на справжні адреси, а не на редирект /uk/", async ({ page, catalog }) => {
  await page.goto(`/ru/categories/${catalog.categorySlug}`);

  await expect(page.locator(`a[hreflang="uk-UA"][href="/categories/${catalog.categorySlug}"]`).first()).toBeAttached();
  await expect(page.locator('a[href="/uk"], a[href^="/uk/"], a[href^="/uk?"]')).toHaveCount(0);
});

test("товар у будь-якій мові віддає Google українську сторінку: canonical на неї і без noindex", async ({ request, catalog }) => {
  const ukrainian = `/product/${catalog.productSlug}`;

  for (const path of [ukrainian, `/ru${ukrainian}`, `/pl${ukrainian}?from=%2Fpl%2Fcategories%2F${catalog.categorySlug}`]) {
    const html = await (await request.get(path)).text();
    const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1] ?? "";

    expect(new URL(canonical).pathname, path).toBe(ukrainian);
    expect(isNoindex(html), path).toBe(false);
  }
});

test("головна називає сайт для видачі Google розміткою WebSite", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const jsonLd = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g), ([, json]) => JSON.parse(json));

  expect(jsonLd).toContainEqual(expect.objectContaining({ "@type": "WebSite", name: "Audiparts" }));
});

test("сторінка моделі не веде в порожні пари «категорія + модель»", async ({ request }) => {
  const model = await modelWithParts(request);
  const html = await (await request.get(`/${model}`)).text();
  const hrefs = Array.from(html.matchAll(/href="(\/categories\/[^/"]+\/([^/"?#]+))"/g))
    .filter(([, , modelSlug]) => modelSlug === model)
    .map(([, href]) => href);
  const pairs = Array.from(new Set(hrefs));

  expect(pairs.length).toBeGreaterThan(0);
  for (const pair of pairs) expect(isNoindex(await (await request.get(pair)).text()), pair).toBe(false);
});

test("мега-меню на сторінці моделі веде лише в пари з запчастинами", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "мега-меню — на комп'ютері; телефон перевіряє своє меню");
  const model = await modelWithParts(request);

  await page.goto(`/${model}`);
  await page.getByRole("button", { name: "Каталог", exact: true }).click();
  const menu = page.getByRole("navigation", { name: "Каталог товарів" });
  await expect(menu.getByRole("link").first()).toBeVisible();
  const hrefs = await menu.locator(`a[href$="/${model}"]`).evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
  const pairs = Array.from(new Set(hrefs));

  expect(pairs.length).toBeGreaterThan(0);
  for (const pair of pairs) expect(isNoindex(await (await request.get(pair)).text()), pair).toBe(false);
});

test("мобільне меню на сторінці моделі пропонує лише категорії з її запчастинами", async ({ page, request, isMobile }) => {
  test.skip(!isMobile, "меню-шторка — на телефоні; комп'ютер перевіряє мега-меню");
  const model = await modelWithParts(request);
  const { data } = await (await request.get(`${API}/api/product/${STORE_ID}/model/${model}?pageSize=1`)).json();
  const withParts = new Set(data.related.categories.map(({ name }: { name: string }) => name));

  await page.goto(`/${model}`);
  await page.getByRole("button", { name: "Меню" }).click();
  await page.getByRole("button", { name: "Каталог товарів" }).click();
  const topLevel = page.getByRole("dialog").locator("ul").first().locator(":scope > li > div > button:first-child");
  await expect(topLevel.first()).toBeVisible();
  const names = await topLevel.allInnerTexts();

  expect(names.length).toBeGreaterThan(0);
  for (const name of names) expect(withParts.has(name.trim()), name).toBe(true);
});
