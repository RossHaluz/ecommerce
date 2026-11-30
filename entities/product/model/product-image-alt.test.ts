import { describe, expect, it } from "vitest";
import { productImageAlt } from "./product-image-alt";

describe("productImageAlt", () => {
  it("names the part like the page heading, with the model and the OE number", () => {
    expect(
      productImageAlt({ title: "фара ліва matrix  q8", catalog_number: "4M8941035", models: [{ model: { name: "Q8 2018- 2023" } }] }),
    ).toBe("Фара ліва matrix Q8 для Audi Q8 (2018–2023), OE 4M8941035");
  });

  it("leaves out what the part does not have", () => {
    expect(productImageAlt({ title: "кронштейн", catalog_number: "", models: [] })).toBe("Кронштейн");
  });
});
