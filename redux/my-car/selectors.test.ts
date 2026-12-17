import { describe, expect, it } from "vitest";
import { selectMyCarRehydrated } from "./selectors";

const car = { modelName: "q7-4m", name: "Q7 4M" };

describe("selectMyCarRehydrated", () => {
  it("is false until redux-persist has read localStorage", () => {
    expect(selectMyCarRehydrated({ myCar: { car: null } })).toBe(false);
    expect(selectMyCarRehydrated({ myCar: { car: null, _persist: { rehydrated: false } } })).toBe(false);
  });

  it("is true once it has, with or without a saved car", () => {
    expect(selectMyCarRehydrated({ myCar: { car: null, _persist: { rehydrated: true } } })).toBe(true);
    expect(selectMyCarRehydrated({ myCar: { car, _persist: { rehydrated: true } } })).toBe(true);
  });
});
