import { afterEach, describe, expect, it, vi } from "vitest";
import { isAskDue, parseAskedAt, readAskedAt, rememberAskedAt } from "./asked-at";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 14);

describe("when to ask again", () => {
  it("asks a browser it never asked", () => {
    expect(isAskDue(parseAskedAt(null), NOW, 30)).toBe(true);
  });

  it("waits the given number of days after asking", () => {
    expect(isAskDue(NOW, NOW + 29 * DAY, 30)).toBe(false);
    expect(isAskDue(NOW, NOW + 30 * DAY, 30)).toBe(true);
  });

  it("treats anything it did not write as never asked", () => {
    for (const stored of ["", "soon", "-5", "NaN"]) expect(parseAskedAt(stored)).toBeNull();
    expect(parseAskedAt(String(NOW))).toBe(NOW);
  });
});

describe("remembering in the browser", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads back what it wrote under the same key", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value) },
    });
    rememberAskedAt("somePrompt", NOW);
    expect(readAskedAt("somePrompt")).toBe(NOW);
    expect(readAskedAt("otherPrompt")).toBeNull();
  });

  it("never throws when storage is blocked (private mode)", () => {
    const blocked = () => {
      throw new Error("SecurityError");
    };
    vi.stubGlobal("window", { localStorage: { getItem: blocked, setItem: blocked } });
    expect(() => rememberAskedAt("somePrompt")).not.toThrow();
    expect(readAskedAt("somePrompt")).toBeNull();
  });
});
