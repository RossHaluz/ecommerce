/** Not on the Google return page itself: it is already signing the person in. */
export const isOneTapPlace = (pathname: string) => !/^\/auth(\/|$)/.test(pathname);
