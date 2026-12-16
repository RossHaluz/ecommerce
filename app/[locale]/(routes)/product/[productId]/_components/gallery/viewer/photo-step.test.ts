import { describe, expect, it } from "vitest";
import { keyStep, stepPhoto } from "./photo-step";

describe("stepPhoto", () => {
  it("moves forward and back inside the set", () => {
    expect(stepPhoto(0, 1, 3)).toBe(1);
    expect(stepPhoto(2, -1, 3)).toBe(1);
  });

  it("wraps past the last and the first photo", () => {
    expect(stepPhoto(2, 1, 3)).toBe(0);
    expect(stepPhoto(0, -1, 3)).toBe(2);
  });

  it("stays on the only photo and survives an empty set", () => {
    expect(stepPhoto(0, 1, 1)).toBe(0);
    expect(stepPhoto(0, -1, 0)).toBe(0);
  });
});

describe("keyStep", () => {
  it("flips with the arrow keys and ignores the rest", () => {
    expect(keyStep("ArrowRight")).toBe(1);
    expect(keyStep("ArrowLeft")).toBe(-1);
    expect(keyStep("Enter")).toBe(0);
    expect(keyStep("ArrowUp")).toBe(0);
  });
});
