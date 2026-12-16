import { describe, expect, it } from "vitest";
import { fitVerdict } from "./fit-verdict";

const links = (...slugs: string[]) => slugs.map((modelName) => ({ model: { modelName } }));
const q7 = { modelName: "q7-4m-2015-2019", name: "Q7 4M 2015-2019" };

describe("fitVerdict", () => {
  it("says nothing when the part lists no models", () => {
    expect(fitVerdict([], q7)).toBeNull();
    expect(fitVerdict([{ model: null }, { model: { modelName: "" } }], undefined)).toBeNull();
  });

  it("asks to choose a car when none is remembered", () => {
    expect(fitVerdict(links("q7-4m-2015-2019"), null)).toEqual({ state: "choose" });
  });

  it("fits when the car is one of the listed models", () => {
    expect(fitVerdict(links("q8-2018--2023", "q7-4m-2015-2019"), q7)).toEqual({ state: "fits", car: q7 });
  });

  // Сусіднє покоління не зараховуємо: у рестайлінгу деталі часто інші, тож чесніше «перевірте за VIN», ніж «підходить».
  it("is other when the car is not listed, even a neighbouring generation", () => {
    expect(fitVerdict(links("q7-4m-2020-2024"), q7)).toEqual({ state: "other", car: q7 });
  });
});
