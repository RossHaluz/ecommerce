import { test, expect } from "./fixtures";

// Мінімальний валідний PNG 1×1: поле приймає лише JPEG, PNG і WebP.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);
const png = (name: string) => ({ name, mimeType: "image/png", buffer: PNG });

// 24.12: друге «Додати фото» стирало вже вибрані.
test("VIN-заявка: друге «Додати фото» дописує до вибраних, а зайве можна прибрати", async ({ page }) => {
  await page.goto("/vin");
  const input = page.locator('input[type="file"]');
  const chosen = page.getByRole("listitem").filter({ hasText: /\.png$/ });

  await input.setInputFiles([png("dveri-1.png")]);
  await input.setInputFiles([png("dveri-2.png")]);
  await expect(chosen).toHaveText(["dveri-1.png", "dveri-2.png"]);

  await page.getByRole("button", { name: "Прибрати фото dveri-1.png" }).click();
  await expect(chosen).toHaveText(["dveri-2.png"]);
});
