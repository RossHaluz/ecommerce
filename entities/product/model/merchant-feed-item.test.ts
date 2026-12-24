import { describe, expect, it } from "vitest";
import { createTranslator } from "next-intl";
import uk from "@/messages/uk.json";
import { toMerchantFeedItem } from "./merchant-feed-item";
import type { PassportTranslate } from "./product-passport";

const passportT = createTranslator({ locale: "uk", messages: uk, namespace: "product.passport" }) as unknown as PassportTranslate;
const context = { siteUrl: "https://audiparts.com.ua", usdToUahRate: 45.45, passportT };

const product = {
  product_name: "komplekt-far-matrix-q8-4m8941035-8530",
  article: "8530",
  title: "комплект фар matrix  q8",
  description: "ціна вказана без омивачів",
  price: 3600,
  quantity: 1,
  catalog_number: "4M8941035",
  images: [{ url: "8530-1.JPG" }, { url: "8530-2.JPG" }],
  condition: "used" as const,
  models: [{ model: { name: "Q8 2018- 2023" } }],
  popularity: 7,
};

describe("toMerchantFeedItem", () => {
  it("labels the offer by its hryvnia price band and popularity for Shopping bid groups", () => {
    expect(toMerchantFeedItem(product, context)?.customLabels).toEqual(["price-10k-plus", "popular"]);
    expect(toMerchantFeedItem({ ...product, price: 10, popularity: undefined }, context)?.customLabels).toEqual([
      "price-0-1k",
      "not-viewed",
    ]);
  });

  it("builds the offer the product page shows: same heading, hryvnia price, condition, OE number", () => {
    const item = toMerchantFeedItem(product, context);

    expect(item).toMatchObject({
      id: "8530",
      link: "https://audiparts.com.ua/product/komplekt-far-matrix-q8-4m8941035-8530",
      price: "163620 UAH",
      availability: "in_stock",
      condition: "used",
      brand: "Audi",
      mpn: "4M8941035",
    });
    expect(item?.title).toBe("Комплект фар matrix Q8 для Audi Q8 (2018–2023) 4M8941035");
    expect(item?.imageLink).toMatch(/\/products\/8530-1\.JPG$/);
    expect(item?.additionalImageLinks).toHaveLength(1);
  });

  it("describes the part like its page: the manager's note, then the description from its data", () => {
    expect(toMerchantFeedItem(product, context)?.description).toBe(
      "ціна вказана без омивачів Комплект фар matrix Q8 для Audi Q8 (2018–2023) — оригінальна вживана деталь, OE-номер 4M8941035. " +
        "Є в наявності: відправимо Новою поштою, доставка по Україні 2–3 дні, оплата при отриманні або на картку. " +
        "Звірте OE-номер на своїй деталі з 4M8941035 або надішліть VIN у Viber чи Telegram — менеджер безкоштовно перевірить сумісність.",
    );
  });

  it("still describes the part when the manager wrote nothing, instead of repeating the title", () => {
    expect(toMerchantFeedItem({ ...product, description: "  " }, context)?.description).toMatch(/^Комплект фар matrix Q8 для Audi Q8/);
  });

  it("calls the part Audi only when it fits an Audi", () => {
    expect(toMerchantFeedItem({ ...product, models: [{ model: { name: "TOUAREG 2018-" } }] }, context)).not.toHaveProperty("brand");
  });

  // Живий фід 2026-12-21: «… (не оригінал)» з brand Audi і «оригінальна» в описі; 30 деталей Ford/BMW без моделей — brand Audi.
  it("neither brands nor describes a non-original part as an original Audi one", () => {
    const item = toMerchantFeedItem({ ...product, title: "фара протитуманна  левая нова (не оригінал)", condition: "new" }, context);

    expect(item).not.toHaveProperty("brand");
    expect(item?.description).toContain("неоригінальна деталь (замінник), нова");
    expect(item?.description).not.toMatch(/(^|[^е])оригінальна/);
  });

  it("gives no Audi brand to another make's part that has no models", () => {
    expect(toMerchantFeedItem({ ...product, title: "стартер ford", models: [] }, context)).not.toHaveProperty("brand");
  });

  it("does not send a placeholder (a model code) as the part number", () => {
    expect(toMerchantFeedItem({ ...product, catalog_number: "8MA" }, context)).not.toHaveProperty("mpn");
  });

  // 47 offers were disapproved for a main photo under 500×500 while a larger one sat second.
  it("leads with the first photo Google accepts when the main one is too small", () => {
    const images = [
      { url: "8530-1.webp", width: 800, height: 450 },
      { url: "8530-2.webp", width: 1600, height: 900 },
    ];
    const item = toMerchantFeedItem({ ...product, images }, context);

    expect(item?.imageLink).toMatch(/\/products\/8530-2\.webp\?v=1600x900$/);
    expect(item?.additionalImageLinks[0]).toMatch(/\/products\/8530-1\.webp\?v=800x450$/);
  });

  it("caps extra photos at the 10 Google accepts", () => {
    const images = Array.from({ length: 15 }, (_, i) => ({ url: `${i}.jpg` }));
    expect(toMerchantFeedItem({ ...product, images }, context)?.additionalImageLinks).toHaveLength(10);
  });

  it.each([
    ["a negotiable (zero) price", { price: 0 }],
    ["no photo", { images: [] }],
    ["zero quantity (on order, no date to give Google)", { quantity: 0 }],
    ["an unknown condition, which Google would read as new", { condition: undefined }],
  ])("leaves out a product with %s", (_, change) => {
    expect(toMerchantFeedItem({ ...product, ...change }, context)).toBeNull();
  });

  it("carries the site category as product_type when the catalog is known", () => {
    const categoryPaths = new Map([["lights", ["Кузов", "Фари"]]]);
    const item = toMerchantFeedItem({ ...product, categories: [{ categoryId: "lights" }] }, { ...context, categoryPaths });

    expect(item?.productType).toBe("Кузов > Фари");
  });

  it("leaves product_type out when the catalog did not load", () => {
    expect(toMerchantFeedItem({ ...product, categories: [{ categoryId: "lights" }] }, context)?.productType).toBeUndefined();
  });

  it("falls back to the slug when the product has no article", () => {
    expect(toMerchantFeedItem({ ...product, article: "" }, context)?.id).toBe(product.product_name);
  });
});
