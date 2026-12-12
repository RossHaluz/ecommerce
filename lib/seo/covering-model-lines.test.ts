import { describe, expect, it } from "vitest";
import { coveringModelLines, withModelLinesFirst } from "./covering-model-lines";

const lines = [
  { name: "Q7", modelName: "q7", generations: [{ modelName: "q7-4l" }, { modelName: "q7-4m" }] },
  { name: "Q5", modelName: "q5", generations: [{ modelName: "q5-8r" }, { modelName: "q5-80a" }] },
];

describe("coveringModelLines", () => {
  it("returns the lines that have one of the shown generations, without their generation list", () => {
    expect(coveringModelLines([{ modelName: "q7-4m" }, { modelName: "s7-c8" }], lines)).toEqual([{ name: "Q7", modelName: "q7" }]);
  });

  it("returns nothing when no shown model belongs to a line", () => {
    expect(coveringModelLines([{ modelName: "s7-c8" }], lines)).toEqual([]);
  });
});

describe("withModelLinesFirst", () => {
  it("puts the covering lines before the models", () => {
    const models = [{ name: "Q5 80A", modelName: "q5-80a" }];
    expect(withModelLinesFirst(models, lines)).toEqual([{ name: "Q5", modelName: "q5" }, ...models]);
  });
});
