import { describe, expect, it } from "vitest";
import { DISMISS_DAYS, isPromptDue, parsePromptMemory } from "./channel-prompt";

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.UTC(2026, 11, 11);

describe("channel prompt", () => {
  it("shows to a visitor it has never met", () => {
    expect(isPromptDue(parsePromptMemory(null), NOW)).toBe(true);
  });

  it("never shows again after «Приєднатися»", () => {
    expect(isPromptDue(parsePromptMemory(JSON.stringify({ joined: true })), NOW + 1000 * DAY)).toBe(false);
  });

  it("comes back only after the pause once closed", () => {
    const closed = parsePromptMemory(JSON.stringify({ dismissedAt: NOW }));
    expect(isPromptDue(closed, NOW + (DISMISS_DAYS - 1) * DAY)).toBe(false);
    expect(isPromptDue(closed, NOW + DISMISS_DAYS * DAY)).toBe(true);
  });

  it("treats anything it did not write as no memory", () => {
    for (const stored of ["{oops", "42", JSON.stringify({ joined: "yes" }), JSON.stringify({ dismissedAt: "today" })]) {
      expect(parsePromptMemory(stored)).toBeNull();
    }
  });
});
