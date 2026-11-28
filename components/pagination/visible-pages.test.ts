import { describe, expect, it } from "vitest";
import { visiblePages } from "./visible-pages";

describe("visiblePages", () => {
  it("centres five numbers on the current page and stays inside the list", () => {
    expect(visiblePages(1, 35)).toEqual([1, 2, 3, 4, 5]);
    expect(visiblePages(10, 35)).toEqual([8, 9, 10, 11, 12]);
    expect(visiblePages(35, 35)).toEqual([31, 32, 33, 34, 35]);
    expect(visiblePages(2, 3)).toEqual([1, 2, 3]);
  });
});
