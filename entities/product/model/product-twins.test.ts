import { describe, it, expect } from "vitest";
import { twinCanonicalSlug, withoutTwins } from "./product-twins";

describe("twinCanonicalSlug", () => {
  it("points a pilot group's page at its lead", () => {
    expect(twinCanonicalSlug({ product_name: "moldynh-8615", catalog_number: " 4m0853651aj " }, "moldynh-8447")).toBe(
      "moldynh-8447",
    );
  });

  it("keeps the lead's own page self-canonical", () => {
    expect(twinCanonicalSlug({ product_name: "moldynh-8447", catalog_number: "4M0853651AJ" }, "moldynh-8447")).toBe(
      "moldynh-8447",
    );
  });

  it("leaves groups outside the pilot self-canonical", () => {
    expect(twinCanonicalSlug({ product_name: "kapot-8869", catalog_number: "80A823029" }, "kapot-8447")).toBe("kapot-8869");
  });

  it("stays self-canonical when no unit of the group is in stock", () => {
    expect(twinCanonicalSlug({ product_name: "moldynh-8615", catalog_number: "4M0853651AJ" }, null)).toBe("moldynh-8615");
  });
});

describe("withoutTwins", () => {
  it("drops products already shown as twins", () => {
    expect(withoutTwins([{ id: "a" }, { id: "b" }, { id: "c" }], [{ id: "b" }])).toEqual([{ id: "a" }, { id: "c" }]);
  });
});
