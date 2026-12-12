import { describe, expect, it } from "vitest";
import { pickPopularModelLines } from "./popular-models";

const model = (modelName: string) => ({ modelName });

describe("pickPopularModelLines", () => {
  it("links the curated lines in the curated order, not the API order", () => {
    const models = ["q5-80a-2021-", "q7-4m-2015-2019", "q5-8r-2012-2017", "q7-4l-2005-2010"].map(model);

    expect(pickPopularModelLines(models)).toEqual([
      { modelName: "q7", name: "Q7" },
      { modelName: "q5", name: "Q5" },
    ]);
  });

  it("drops a line with a single generation, which has no page of its own", () => {
    expect(pickPopularModelLines([model("q8-2018--2023")])).toEqual([]);
  });

  it("does not count SQ7 as a Q7 generation", () => {
    expect(pickPopularModelLines([model("sq7-4m"), model("q7-4m-2015-2019")])).toEqual([]);
  });
});
