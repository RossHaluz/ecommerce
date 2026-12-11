const DAY_MS = 24 * 60 * 60 * 1000;
export const DISMISS_DAYS = 30;

/** Що цей браузер пам'ятає про плашку Telegram-каналу. */
export type PromptMemory = { joined: true } | { dismissedAt: number } | null;

/** Що б не лежало в localStorage — зрозумілий нам запис або нічого. */
export const parsePromptMemory = (stored: string | null): PromptMemory => {
  try {
    const value: unknown = JSON.parse(stored ?? "null");
    if (!value || typeof value !== "object") return null;
    if ("joined" in value && value.joined === true) return { joined: true };
    if ("dismissedAt" in value && typeof value.dismissedAt === "number") return { dismissedAt: value.dismissedAt };
    return null;
  } catch {
    return null;
  }
};

// Приєднався — більше ніколи; закрив — знову через DISMISS_DAYS, канал тим часом поповнюється.
export const isPromptDue = (memory: PromptMemory, now: number): boolean => {
  if (!memory) return true;
  if ("joined" in memory) return false;
  return now - memory.dismissedAt >= DISMISS_DAYS * DAY_MS;
};
