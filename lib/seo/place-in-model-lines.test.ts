import { describe, expect, it } from "vitest";
import { categoryModelPaths, modelPaths } from "./catalog-paths";
import { placeInModelLines } from "./place-in-model-lines";

const lines = [{ modelName: "q7", generations: [{ modelName: "q7-4l-2005-2010" }, { modelName: "q7-4m-2015-2019" }] }];
const categories = [{ id: "c1", category_name: "bampera" }];

describe("placeInModelLines", () => {
  it("puts a generation's product on its line pages too", () => {
    const products = [{ categories: [{ categoryId: "c1" }], models: [{ model: { modelName: "q7-4m-2015-2019" } }] }];
    const placed = placeInModelLines(products, lines);

    expect(modelPaths(placed).sort()).toEqual(["/q7", "/q7-4m-2015-2019"]);
    expect(categoryModelPaths(placed, categories).sort()).toEqual(["/categories/bampera/q7", "/categories/bampera/q7-4m-2015-2019"]);
  });

  it("adds the line once for a product fitting two of its generations", () => {
    const products = [{ models: [{ model: { modelName: "q7-4l-2005-2010" } }, { model: { modelName: "q7-4m-2015-2019" } }] }];

    expect(placeInModelLines(products, lines)[0].models).toHaveLength(3);
  });

  it("leaves a model outside any line as it is", () => {
    const product = { models: [{ model: { modelName: "s7-c8-2018-25" } }] };

    expect(placeInModelLines([product], lines)[0]).toBe(product);
  });
});
