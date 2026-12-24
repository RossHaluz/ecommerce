import { describe, expect, it } from "vitest";
import { vinInQuery } from "./vin-query";

describe("vinInQuery", () => {
  // Справжній запит без результатів, GA4 04–20.12.
  it("recognises a VIN typed into the search, in any case and with spaces", () => {
    expect(vinInQuery("wauzzzf25ln023739")).toBe("WAUZZZF25LN023739");
    expect(vinInQuery(" WAUZZZ F25L N023739 ")).toBe("WAUZZZF25LN023739");
  });

  it("does not take an OE number, an article or a phrase for a VIN", () => {
    expect(vinInQuery("4M8853174MX3")).toBeNull();
    expect(vinInQuery("8530")).toBeNull();
    expect(vinInQuery("фара ліва q7 4m")).toBeNull();
    expect(vinInQuery("WAUZZZF25LO023739")).toBeNull();
  });
});
