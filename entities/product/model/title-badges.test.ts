import { describe, it, expect } from "vitest";
import { titleBadges } from "./title-badges";

describe("titleBadges", () => {
  it("shows side, type and version in that order", () => {
    expect(titleBadges("фара ліва matrix q8 usa")).toEqual(["left", "matrix", "usa"]);
    expect(titleBadges("Комплект фар Q8 рест laser")).toEqual(["set", "laser", "facelift"]);
  });

  it("keeps at most three", () => {
    expect(titleBadges("фара права full led q8 рест usa")).toEqual(["right", "fullLed", "facelift"]);
  });

  it("never badges a pre-facelift part as facelift", () => {
    expect(titleBadges("бампер a6 c7 s-line дорест.")).toEqual([]);
    expect(titleBadges("решітка бампера переднього ліва до рест а6с7")).toEqual(["left"]);
    expect(titleBadges("бампер задній q5 80a s-line рест")).toEqual(["facelift"]);
  });

  it("does not mistake a word that merely contains «прав» or «лів»", () => {
    expect(titleBadges("справжній бампер")).toEqual([]);
    expect(titleBadges("кут фари q7 q8")).toEqual([]);
  });
});
