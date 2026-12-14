const DAY_MS = 24 * 60 * 60 * 1000;
// Chrome starts hiding a site's requests once people keep dismissing them, so a dismissed one waits a month.
export const ASK_AGAIN_DAYS = 30;

/** Not while someone is paying or signing in: a browser window there interrupts what matters more. */
export const isPushPlace = (pathname: string) => !/^\/(checkout|success|auth)(\/|$)/.test(pathname);

/** When this browser was last asked, or null; anything we did not write counts as never. */
export const parseAskedAt = (stored: string | null): number | null => {
  const value = Number(stored);
  return stored && Number.isFinite(value) && value > 0 ? value : null;
};

export const isAskDue = (askedAt: number | null, now: number) => askedAt === null || now - askedAt >= ASK_AGAIN_DAYS * DAY_MS;
