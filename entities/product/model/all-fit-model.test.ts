import { describe, expect, it } from "vitest";
import { allFitModel } from "./all-fit-model";

const fits = (...ids: string[]) => ({ models: ids.map((id) => ({ model: { id, name: id } })) }) as never;

describe("allFitModel", () => {
  it("is true when every part fits the model, also as one of several", () => {
    expect(allFitModel([fits("q8"), fits("q7", "q8")], "q8")).toBe(true);
  });

  // Регресія: заголовок «Ще для Q8» стояв над стрічкою, де після деталей Q8 йшли деталі інших моделей.
  it("is false when any part is for another model", () => {
    expect(allFitModel([fits("q8"), fits("q5")], "q8")).toBe(false);
  });

  it("is false for an empty list", () => {
    expect(allFitModel([], "q8")).toBe(false);
  });
});
