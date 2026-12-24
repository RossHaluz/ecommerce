import { describe, expect, it } from "vitest";
import { buildProductMeta } from "./product-meta";

const product = {
  title: "бампер  задній q7 4m s-line ",
  catalog_number: "4M0807511GRU ",
  quantity: 1,
  models: [{ model: { name: "Q7 4M 2015-2019" } }],
};

describe("buildProductMeta", () => {
  it("puts the OE number first and writes the name as the H1 does", () => {
    expect(buildProductMeta(product).title).toBe(
      "4M0807511GRU — Бампер задній Q7 4M s-line Audi (Ауді) Q7 4M (2015–2019) | Audiparts"
    );
  });

  it("does not repeat a model the manager already wrote into the name, nor call a Jeep part Audi", () => {
    const jeep = {
      ...product,
      title: "Захист днища jeep grand cherokee wk2 (2010–2022)",
      catalog_number: "68191341",
      models: [{ model: { name: "Jeep Grand Cherokee WK2 (2010–2022)" } }],
    };
    const meta = buildProductMeta(jeep);

    expect(meta.title).toBe("68191341 — Захист днища jeep grand cherokee WK2 (2010–2022) | Audiparts");
    expect(meta.description).toMatch(/^Купити Захист днища jeep grand cherokee WK2 \(2010–2022\) 68191341\. В наявності\./);
  });

  it("keeps the title short by naming at most two models", () => {
    const models = ["Q7 4M 2015-2019", "Q7 4M 2020-2024", "Q8 2018- 2023"].map((name) => ({
      model: { name },
    }));

    expect(buildProductMeta({ ...product, models }).title).toContain(
      "Audi (Ауді) Q7 4M (2015–2019), Q7 4M (2020–2024) |"
    );
  });

  it("starts with the name when the product has no OE number", () => {
    expect(buildProductMeta({ ...product, catalog_number: "" }).title).toMatch(
      /^Бампер задній Q7 4M s-line Audi/
    );
  });

  it("leaves no dangling space when the product has no models", () => {
    const meta = buildProductMeta({ ...product, models: [] });

    expect(meta.title).toContain("s-line Audi (Ауді) | Audiparts");
    expect(meta.description).toContain("для Audi (Ауді). ");
  });

  it("says in the description whether the part is in stock", () => {
    expect(buildProductMeta(product).description).toContain("В наявності");
    expect(buildProductMeta({ ...product, quantity: 0 }).description).toContain(
      "Під замовлення"
    );
  });

  it("keeps a part sold long ago (or undated) out of the index and says it is sold", () => {
    const meta = buildProductMeta({ ...product, isArchived: true });
    expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.description).toContain("продано");
  });

  it("states index explicitly for a part on sale, so the /pl layout's noindex never reaches a product page", () => {
    expect(buildProductMeta(product).robots).toEqual({ index: true, follow: true });
  });

  it("keeps a part sold within 60 days in the index, still saying it is sold", () => {
    const meta = buildProductMeta(
      { ...product, isArchived: true, archivedAt: "2026-11-20T10:00:00Z" },
      new Date("2026-11-30T10:00:00Z"),
    );
    expect(meta.robots).toEqual({ index: true, follow: true });
    expect(meta.description).toContain("продано");
  });

  it("does not invite to buy a sold part — it offers matching by OE number or VIN instead", () => {
    const description = buildProductMeta({ ...product, isArchived: true }).description;

    expect(description).toMatch(/^Бампер задній Q7 4M s-line 4M0807511GRU для Audi \(Ауді\) Q7 4M \(2015–2019\) — продано\. Підберемо таку саму або сумісну деталь за OE-номером чи VIN/);
    expect(description).not.toContain("Купити");
  });

  it("does not call another brand Audi", () => {
    const meta = buildProductMeta({ ...product, models: [{ model: { name: "TOUAREG 2018-" } }] });

    expect(meta.title).toContain("s-line TOUAREG (2018+) | Audiparts");
    expect(meta.title).not.toContain("Audi (Ауді)");
    expect(meta.description).toContain("для TOUAREG (2018+).");
  });

  it("keeps Audi first when a part also fits another brand, so the two-model title still names Audi", () => {
    const models = ["TOUAREG 2018-", "TOUAREG 15-18", "Q7 4M 2015-2019"].map((name) => ({ model: { name } }));

    expect(buildProductMeta({ ...product, models }).title).toContain("Audi (Ауді) Q7 4M (2015–2019), TOUAREG (2018+) |");
  });

  it("shows the UAH price next to the stock status, so the search snippet carries it", () => {
    expect(buildProductMeta({ ...product, priceUah: 6356 }).description).toMatch(/В наявності, ціна 6\s356\s₴\. Оригінальна/);
  });

  it("shows no price for a sold part or when the bank rate is unavailable", () => {
    expect(buildProductMeta({ ...product, isArchived: true, priceUah: 6356 }).description).not.toContain("ціна");
    expect(buildProductMeta({ ...product, priceUah: null }).description).toContain("В наявності. Оригінальна");
  });

  it("calls a non-original part non-original in the description", () => {
    const description = buildProductMeta({ ...product, title: "Фара протитуманна ліва (не оригінал)" }).description;

    expect(description).toContain("Неоригінальна запчастина");
    expect(description).not.toContain("Оригінальна");
  });

  it("does not add Audi to a part of another make that has no models", () => {
    const meta = buildProductMeta({ ...product, title: "стартер ford", catalog_number: "CV6T11000AB", models: [] });

    expect(meta.title).toBe("CV6T11000AB — Стартер ford | Audiparts");
    expect(meta.description).not.toContain("Audi");
  });

  it("does not lead the title with a placeholder that is not a part number", () => {
    expect(buildProductMeta({ ...product, catalog_number: "8MA" }).title).toMatch(/^Бампер задній/);
  });

  it("names the part, its OE number and the model in the description", () => {
    expect(buildProductMeta(product).description).toMatch(
      /^Купити бампер задній Q7 4M s-line 4M0807511GRU для Audi \(Ауді\) Q7 4M \(2015–2019\)\./
    );
  });
});
