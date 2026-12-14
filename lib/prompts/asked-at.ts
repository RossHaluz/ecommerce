const DAY_MS = 24 * 60 * 60 * 1000;

/** When this browser was last asked, or null; anything we did not write counts as never. */
export const parseAskedAt = (stored: string | null): number | null => {
  const value = Number(stored);
  return stored && Number.isFinite(value) && value > 0 ? value : null;
};

export const isAskDue = (askedAt: number | null, now: number, againAfterDays: number) =>
  askedAt === null || now - askedAt >= againAfterDays * DAY_MS;

export const readAskedAt = (storageKey: string): number | null => {
  try {
    return parseAskedAt(window.localStorage.getItem(storageKey));
  } catch {
    return null;
  }
};

export const rememberAskedAt = (storageKey: string, now = Date.now()) => {
  try {
    window.localStorage.setItem(storageKey, String(now));
  } catch {
    // Private mode: the question simply comes back on the next visit.
  }
};
