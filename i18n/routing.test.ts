import { describe, expect, it } from "vitest";
import { routing } from "./routing";

describe("routing", () => {
  it("не шле hreflang у заголовку Link — їх дає <head>, без http:// і без закритої /pl", () => {
    expect(routing.alternateLinks).toBe(false);
  });
});
