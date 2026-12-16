/** Sign-in offers and browser windows wait while someone is buying or already signing in. */
export const mayInterrupt = (pathname: string) => !/^\/(product|cart|checkout|success|auth)(\/|$)/.test(pathname);
