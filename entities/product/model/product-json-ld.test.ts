import { describe, expect, it } from "vitest";
import { buildProductJsonLd } from "./product-json-ld";

const product = {
  title: "обвіс sq8",
  description: "",
  catalog_number: "4M8807065C GRU",
  article: "3362",
  price: 3500,
  quantity: 1,
  images: [{ url: "3362-1.jpg" }],
};

describe("buildProductJsonLd", () => {
  it("describes the part with its OE number and a USD offer", () => {
    const jsonLd = buildProductJsonLd(product);

    expect(jsonLd).toMatchObject({
      "@type": "Product",
      name: "Обвіс SQ8",
      description: "Обвіс SQ8",
      mpn: "4M8807065C GRU",
      sku: "3362",
      brand: { "@type": "Brand", name: "Audi" },
      offers: {
        price: 3500,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    });
    expect(jsonLd?.image?.[0]).toMatch(/\/products\/3362-1\.jpg$/);
  });

  it("prices the offer in whole hryvnias at the shop rate, the same price the page shows", () => {
    expect(buildProductJsonLd(product, 41.55)?.offers).toMatchObject({ price: 145425, priceCurrency: "UAH" });
    expect(buildProductJsonLd({ ...product, price: 12.5 }, 41.55)?.offers).toMatchObject({ price: 519, priceCurrency: "UAH" });
  });

  it("marks a zero-quantity part as back order, not out of stock", () => {
    expect(buildProductJsonLd({ ...product, quantity: 0 })?.offers.availability).toBe(
      "https://schema.org/BackOrder"
    );
  });

  it("marks a sold (archived) part as sold out, whatever its quantity", () => {
    expect(buildProductJsonLd({ ...product, isArchived: true })?.offers.availability).toBe("https://schema.org/SoldOut");
  });

  it("says whether the part is used or new, as the managers marked it", () => {
    expect(buildProductJsonLd({ ...product, condition: "used" })?.offers.itemCondition).toBe("https://schema.org/UsedCondition");
    expect(buildProductJsonLd({ ...product, condition: "new" })?.offers.itemCondition).toBe("https://schema.org/NewCondition");
  });

  it("claims no condition when the backend did not send one", () => {
    expect(buildProductJsonLd(product)?.offers).not.toHaveProperty("itemCondition");
  });

  it("gives no markup at all for a negotiable (zero) price — Google calls a Product without an offer invalid", () => {
    expect(buildProductJsonLd({ ...product, price: 0 })).toBeNull();
  });

  it("states the /returns page rules: 14 days by mail, buyer pays when it did not fit, free when defective", () => {
    expect(buildProductJsonLd(product)?.offers.hasMerchantReturnPolicy).toMatchObject({
      applicableCountry: "UA",
      merchantReturnDays: 14,
      returnMethod: "https://schema.org/ReturnByMail",
      customerRemorseReturnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      itemDefectReturnFees: "https://schema.org/FreeReturn",
    });
  });

  it("calls the part Audi unless it fits only other brands", () => {
    const fits = (...names: string[]) => ({ ...product, models: names.map((name) => ({ model: { name } })) });

    expect(buildProductJsonLd(fits("Q7 4M 2015-2019", "TOUAREG 2018-"))).toHaveProperty("brand");
    expect(buildProductJsonLd(fits("TOUAREG 2018-", "PORSCHE CAYENNE 18-21"))).not.toHaveProperty("brand");
    expect(buildProductJsonLd(fits())).toHaveProperty("brand");
  });

  it("gives no brand to a non-original part or to another make's part without models", () => {
    expect(buildProductJsonLd({ ...product, title: "фара протитуманна левая нова (не оригінал)" })).not.toHaveProperty("brand");
    expect(buildProductJsonLd({ ...product, title: "стартер ford", models: [] })).not.toHaveProperty("brand");
  });

  it("does not claim a placeholder as the part number", () => {
    expect(buildProductJsonLd({ ...product, catalog_number: "8MA" })).not.toHaveProperty("mpn");
  });

  it("omits fields the product does not have", () => {
    const jsonLd = buildProductJsonLd({ title: "x", price: 1, quantity: 1 });

    expect(jsonLd).not.toHaveProperty("mpn");
    expect(jsonLd).not.toHaveProperty("sku");
    expect(jsonLd).not.toHaveProperty("image");
  });
});
