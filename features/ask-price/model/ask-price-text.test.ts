import { describe, it, expect } from "vitest";
import { askPriceText, morePhotosText } from "./ask-price-text";

describe("askPriceText", () => {
  it("names the part, its numbers and its page so the manager opens exactly it", () => {
    expect(
      askPriceText({ id: "p1", title: "фара ліва matrix q8", catalog_number: "4M8941035", article: "8530", product_name: "fara-liva-matrix-q8-8530" }),
    ).toBe("Хочу дізнатися ціну до: Фара ліва matrix Q8, OE 4M8941035, арт. 8530, https://audiparts.com.ua/product/fara-liva-matrix-q8-8530");
  });

  it("leaves out numbers the part does not have", () => {
    expect(askPriceText({ id: "p2", title: "фара", product_name: "fara" })).toBe("Хочу дізнатися ціну до: Фара, https://audiparts.com.ua/product/fara");
  });
});

describe("morePhotosText", () => {
  it("asks for more photos or a video of exactly this part", () => {
    expect(morePhotosText({ id: "p4", title: "фара ліва full led q7 4m", catalog_number: "4M0941033", article: "6208", product_name: "fara-6208" })).toBe(
      "Надішліть, будь ласка, більше фото чи відео: Фара ліва full led Q7 4M, OE 4M0941033, арт. 6208, https://audiparts.com.ua/product/fara-6208",
    );
  });
});
