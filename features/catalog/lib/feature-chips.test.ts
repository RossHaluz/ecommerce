import { describe, expect, it } from "vitest";
import { featureChips } from "./feature-chips";

describe("featureChips", () => {
  it("puts chosen features first, then the ones that still narrow the list", () => {
    expect(featureChips([{ key: "matrix", count: 9 }, { key: "usa", count: 8 }], ["left"])).toEqual([
      { key: "left", selected: true },
      { key: "matrix", count: 9, selected: false },
      { key: "usa", count: 8, selected: false },
    ]);
  });

  it("keeps a chosen feature even when nothing matches, so it can be removed", () => {
    expect(featureChips([], ["left", "matrix"]).map((chip) => chip.key)).toEqual(["left", "matrix"]);
  });

  it("drops features the site cannot label and ones already chosen", () => {
    expect(featureChips([{ key: "turbo", count: 3 }, { key: "left", count: 5 }], ["left"])).toEqual([{ key: "left", selected: true }]);
  });
});
