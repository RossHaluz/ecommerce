export const STARS = [1, 2, 3, 4, 5] as const;
export type Stars = (typeof STARS)[number];

// Asked once a month at most: a survey after every pick would make picking a model annoying.
export const RATE_AGAIN_DAYS = 30;
