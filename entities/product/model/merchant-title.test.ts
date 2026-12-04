import { describe, expect, it } from "vitest";
import { merchantTitle } from "./merchant-title";

const model = (name: string) => ({ model: { name } });

describe("merchantTitle", () => {
  it("adds the OE number after the heading, as buyers search by it", () => {
    expect(merchantTitle({ title: "ліхтар задній лівий q7 2 рест", models: [model("Q7 4M 2024")], catalog_number: "4M0945075B " })).toBe(
      "Ліхтар задній лівий Q7 2 рест для Audi Q7 4M (2024) 4M0945075B"
    );
  });

  it("does not repeat a number that is already in the title", () => {
    expect(merchantTitle({ title: "накладка 4m8941035 led", catalog_number: "4M8941035" })).toBe("Накладка 4M8941035 led");
  });

  it("names the Audi families for a part that fits several models, years folded", () => {
    expect(
      merchantTitle({
        title: "дверка задня ліва q5 80a",
        models: [model("Q5 80A 2017-2020"), model("Q5 80A 2021-"), model("Q7 4M 2015-2019")],
        catalog_number: "80A833051",
      })
    ).toBe("Дверка задня ліва Q5 80A для Audi Q5 80A / Q7 4M 80A833051");
  });

  it("latinises models typed in cyrillic and caps the list at three", () => {
    expect(
      merchantTitle({ title: "диски r19", models: [model("А6 С5"), model("A4 B9 2016-2022"), model("Q3 2018-"), model("Q2 2016-")] })
    ).toBe("Диски R19 для Audi A6 C5 / A4 B9 / Q3");
  });

  it("never calls another brand Audi", () => {
    expect(merchantTitle({ title: "фара ліва", models: [model("TOUAREG 2018-"), model("PORSCHE CAYENNE 18-21")] })).toBe("Фара ліва");
  });

  it("stays within Google's 150 characters", () => {
    expect(merchantTitle({ title: "дуже ".repeat(40), catalog_number: "4M0945075B" }).length).toBeLessThanOrEqual(150);
  });
});
