import { describe, expect, it } from "vitest";
import { partsForCar } from "./parts-for-car";

const lights = { name: "Освітлення", category_name: "osvitlennya", parentId: null };
const headlights = { name: "Фари передні", category_name: "fary-peredni", parentId: "lights-id" };

describe("partsForCar", () => {
  it("leads to the narrowest category of the part for that car", () => {
    expect(partsForCar([{ category: headlights }, { category: lights }], "q5-80a-2021-")).toEqual({
      category: headlights,
      href: "/categories/fary-peredni/q5-80a-2021-",
    });
  });

  it("falls back to every part for the car when the part has no category", () => {
    expect(partsForCar(undefined, "q5-80a-2021-")).toEqual({ category: undefined, href: "/q5-80a-2021-" });
    expect(partsForCar([{ category: null }], "q5-80a-2021-").href).toBe("/q5-80a-2021-");
  });
});
