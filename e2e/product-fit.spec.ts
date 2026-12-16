import type { APIRequestContext, Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const API = process.env.E2E_API_URL ?? "http://localhost:3005";
const STORE_ID = process.env.STORE_ID ?? "25a4ead9-5f7d-4d12-9a93-15ff69478aaa";

interface Car {
  modelName: string;
  name: string;
}

// Саме так redux-persist зберігає «Моя Audi» (як у search.spec.ts).
const rememberCar = (page: Page, car: Car) =>
  page.addInitScript((value) => {
    window.localStorage.setItem(
      "persist:myCar",
      JSON.stringify({ car: JSON.stringify(value), _persist: JSON.stringify({ version: -1, rehydrated: true }) }),
    );
  }, car);

const loadPart = async (request: APIRequestContext) => {
  const products = await (await request.get(`${API}/api/product/${STORE_ID}?pageSize=50`)).json();
  const part = products?.data?.products?.find((p: any) => p.product_name && p.models?.some((m: any) => m.model?.modelName));
  const models = await (await request.get(`${API}/api/model/${STORE_ID}`)).json();
  const listed = new Set(part?.models?.map((m: any) => m.model?.modelName));
  const fitting: Car | undefined = part?.models?.find((m: any) => m.model?.modelName)?.model;
  const other: Car | undefined = (models?.data ?? models)?.find((m: any) => m.name?.trim() && m.modelName && !listed.has(m.modelName));
  return { part, fitting, other };
};

test.describe("товар: чи підійде до моєї Audi", () => {
  test("без обраного авто питає, і вибір не веде з товару", async ({ page, request }) => {
    const { part } = await loadPart(request);
    test.skip(!part, "немає товару зі списком моделей");

    await page.goto(`/product/${part.product_name}`);
    const productUrl = page.url();
    await page.getByTestId("my-car-fit").getByRole("button", { name: /Чи підійде до вашої Audi\?/ }).click();

    // Серія з одним поколінням обирається одним тапом — без другого кроку.
    const sheet = page.getByRole("dialog");
    const single = sheet.getByRole("button").filter({ has: page.getByText("1 покоління", { exact: true }) }).first();
    test.skip((await single.count()) === 0, "немає серії з одним поколінням");
    await single.click();

    await expect(sheet).toBeHidden();
    await expect(page.getByTestId("my-car-fit").getByText(/^(Підходить до вашої|Може не підійти до вашої) /)).toBeVisible();
    expect(page.url()).toBe(productUrl);
  });

  test("авто є в списку моделей — «Підходить до вашої …»", async ({ page, request }) => {
    const { part, fitting } = await loadPart(request);
    test.skip(!part || !fitting, "немає товару зі списком моделей");

    await rememberCar(page, fitting!);
    await page.goto(`/product/${part.product_name}`);

    await expect(page.getByTestId("my-car-fit").getByText(/^Підходить до вашої /)).toBeVisible();
  });

  test("авто немає в списку — «Може не підійти», VIN і дорога до деталей для нього", async ({ page, request }) => {
    const { part, other } = await loadPart(request);
    test.skip(!part || !other, "немає моделі, якої нема в списку товару");

    await rememberCar(page, other!);
    await page.goto(`/product/${part.product_name}`);

    const fit = page.getByTestId("my-car-fit");
    await expect(fit.getByText(/^Може не підійти до вашої /)).toBeVisible();
    await expect(fit.getByRole("button", { name: "Перевірити за VIN-кодом" })).toBeVisible();
    await expect(fit.getByRole("link")).toHaveAttribute("href", new RegExp(`/${other!.modelName}$`));
    // Стрілка приклеєна до тексту: іконкою вона на телефоні переносилась окремим рядком.
    await expect(fit.getByRole("link")).toHaveText(/ →$/);
  });
});
