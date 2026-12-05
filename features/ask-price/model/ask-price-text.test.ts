import { describe, it, expect } from "vitest";
import { askPriceText, partQuestionText } from "./ask-price-text";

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

describe("partQuestionText", () => {
  it("asks about a priced part with the same numbers and link", () => {
    expect(partQuestionText({ id: "p3", title: "крило a6 c7 r", catalog_number: "4G0821102", article: "5811", product_name: "krylo-5811" })).toBe(
      "Питання щодо: Крило A6 C7 r, OE 4G0821102, арт. 5811, https://audiparts.com.ua/product/krylo-5811",
    );
  });
});
