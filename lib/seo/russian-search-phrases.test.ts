import { describe, expect, it } from "vitest";
import { modelRussianPhrases, withoutYears } from "./russian-search-phrases";

describe("modelRussianPhrases", () => {
  it("speaks Audi in Russian, drops the years and keeps one Latin-script variant", () => {
    expect(modelRussianPhrases("Audi Q7 4M (2015–2019)")).toEqual([
      "запчасти Ауди Q7 4M",
      "купить запчасти на Ауди Q7 4M",
      "запчасти Audi Q7 4M б/у",
    ]);
  });

  it("leaves another brand's name as it is", () => {
    expect(modelRussianPhrases("Skoda Octavia (2013–2020)")[0]).toBe("запчасти Skoda Octavia");
  });
});

describe("withoutYears", () => {
  it("strips only a trailing year range", () => {
    expect(withoutYears("Audi Q5 80A (2021+)")).toBe("Audi Q5 80A");
    expect(withoutYears("Audi A6 C7")).toBe("Audi A6 C7");
  });
});
