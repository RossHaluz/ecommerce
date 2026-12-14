// Chrome starts hiding a site's requests once people keep dismissing them, so a dismissed one waits a month.
export const ASK_AGAIN_DAYS = 30;

/** Not while someone is paying or signing in: a browser window there interrupts what matters more. */
export const isPushPlace = (pathname: string) => !/^\/(checkout|success|auth)(\/|$)/.test(pathname);
