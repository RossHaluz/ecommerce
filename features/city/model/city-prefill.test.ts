import { describe, expect, it } from "vitest";
import { cityPrefill } from "./city-prefill";
import { POPULAR_CITIES } from "./popular-cities";

const LVIV = POPULAR_CITIES[1];
const EMPTY = { city: "", ref_city: "" };

describe("cityPrefill", () => {
  it("puts the chosen city into an empty checkout field, with its ref for the warehouse search", () => {
    expect(cityPrefill(EMPTY, LVIV)).toEqual({ city: LVIV.label, ref_city: LVIV.ref });
  });

  it("leaves a field the buyer already filled or started typing", () => {
    expect(cityPrefill({ city: "м. Київ", ref_city: "kyiv-ref" }, LVIV)).toBeNull();
    expect(cityPrefill({ city: "Тер", ref_city: "" }, LVIV)).toBeNull();
  });

  it("does nothing without a chosen city", () => {
    expect(cityPrefill(EMPTY, null)).toBeNull();
  });
});
