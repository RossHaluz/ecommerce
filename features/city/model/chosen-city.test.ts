import { describe, expect, it } from "vitest";
import { parseChosenCity } from "./chosen-city";
import { POPULAR_CITIES } from "./popular-cities";

const KYIV = POPULAR_CITIES[0];

describe("chosen city", () => {
  it("reads back the city it stored", () => {
    expect(parseChosenCity(JSON.stringify(KYIV))).toEqual(KYIV);
  });

  it("keeps only the fields it knows", () => {
    expect(parseChosenCity(JSON.stringify({ ...KYIV, extra: 1 }))).toEqual(KYIV);
  });

  it("treats a city without ref, or anything else, as no city", () => {
    for (const stored of [null, "{oops", "\"Київ\"", JSON.stringify({ ...KYIV, ref: "" }), JSON.stringify({ label: "Київ" })]) {
      expect(parseChosenCity(stored)).toBeNull();
    }
  });

  it("offers popular cities that are complete and distinct", () => {
    expect(POPULAR_CITIES.every((city) => parseChosenCity(JSON.stringify(city)))).toBe(true);
    expect(new Set(POPULAR_CITIES.map((city) => city.ref)).size).toBe(POPULAR_CITIES.length);
  });
});
