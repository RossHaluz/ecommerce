import { describe, expect, it } from "vitest";
import { partBrand } from "./part-brand";

const fits = (...names: string[]) => names.map((name) => ({ model: { name } }));

describe("partBrand", () => {
  it("calls a part Audi when it fits an Audi, even if it also fits another make", () => {
    expect(partBrand({ title: "фара ліва matrix q8", models: fits("Q8 2018- 2023") })).toBe("Audi");
    expect(partBrand({ title: "кронштейн блока управління q74m touareg iii", models: fits("Q7 4M 2015-2019", "TOUAREG 2018-") })).toBe("Audi");
  });

  it("gives no brand to a part that fits only other makes", () => {
    expect(partBrand({ title: "кронштейн", models: fits("TOUAREG 2018-", "PORSCHE CAYENNE 18-21") })).toBeUndefined();
  });

  it("keeps Audi for a part without models — an Audi shop — unless its name names another make", () => {
    expect(partBrand({ title: "кронштейн", models: [] })).toBe("Audi");
    expect(partBrand({ title: "стартер ford", models: [] })).toBeUndefined();
    expect(partBrand({ title: "решітка радіатора права bmw" })).toBeUndefined();
  });

  it("never brands a non-original part Audi", () => {
    expect(partBrand({ title: "фара протитуманна левая нова (не оригінал)", models: fits("Q5 8R 2008-2012") })).toBeUndefined();
  });
});
