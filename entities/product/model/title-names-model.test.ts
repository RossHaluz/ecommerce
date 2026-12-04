import { describe, expect, it } from "vitest";
import { titleNamesModel } from "./title-names-model";

describe("titleNamesModel", () => {
  it("finds the model however the manager spelled its years", () => {
    expect(titleNamesModel("Захист днища jeep grand cherokee wk2 (2010–2022)", "Jeep Grand Cherokee WK2 (2010–2022)")).toBe(true);
    expect(titleNamesModel("Захист днища jeep grand cherokee wk2 2010-2022", "Jeep Grand Cherokee WK2 (2010–2022)")).toBe(true);
  });

  it("does not count a bare code as the model with its years", () => {
    expect(titleNamesModel("Обвіс sq8 q8", "Q8 2018- 2023")).toBe(false);
  });

  it("never matches an empty model name", () => {
    expect(titleNamesModel("Фара", "  ")).toBe(false);
  });
});
