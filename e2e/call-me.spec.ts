import { test, expect, type Page } from "@playwright/test";
import { reply } from "./fake-api";

// The lead endpoint is answered inside the browser, so no request ever reaches the managers.
async function fakeLeadApi(page: Page, status: number) {
  const calls = { count: 0 };
  await page.route("**/api/call-me/*", (route) => {
    calls.count += 1;
    return reply(route, status, {});
  });
  return calls;
}

async function openDialogRu(page: Page) {
  await page.goto("/ru");
  await page.getByRole("button", { name: "Заказать звонок" }).click();
  await expect(page.getByRole("heading", { name: "Перезвоните мне" })).toBeVisible();
}

async function typeValidPhone(page: Page) {
  const field = page.getByLabel("Номер телефона");
  await field.click();
  await field.pressSequentially("671234567");
  await expect(field).toHaveValue("+380 671 23 45 67");
}

test.describe("форма «Перезвоните мне» мовою сторінки", () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== "desktop", "«Заказать звонок» — у шапці на комп'ютері"));

  test("порожній номер — підказка російською, заявка не йде", async ({ page }) => {
    const calls = await fakeLeadApi(page, 200);
    await openDialogRu(page);
    await page.getByRole("button", { name: "Жду звонка" }).click();
    await expect(page.getByText("Номер телефона обязателен")).toBeVisible();
    expect(calls.count).toBe(0);
  });

  test("збій сервера — зрозуміле повідомлення російською, форма лишається", async ({ page }) => {
    await fakeLeadApi(page, 500);
    await openDialogRu(page);
    await typeValidPhone(page);
    await page.getByRole("button", { name: "Жду звонка" }).click();
    await expect(page.getByText("Упс, что-то пошло не так…")).toBeVisible();
    await expect(page.getByRole("button", { name: "Жду звонка" })).toBeVisible();
  });

  test("успіх — подяка російською", async ({ page }) => {
    const calls = await fakeLeadApi(page, 200);
    await openDialogRu(page);
    await page.getByLabel("Имя").fill("Олег");
    await typeValidPhone(page);
    await page.getByRole("button", { name: "Жду звонка" }).click();
    await expect(page.getByRole("heading", { name: "Спасибо за обращение!" })).toBeVisible();
    expect(calls.count).toBe(1);
  });
});
