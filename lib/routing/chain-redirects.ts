export type UrlRewrite = (url: URL) => URL | null;

// Each rewrite sees the address after the previous one: /uk/…?from= used to take two 308s, and Google follows chains reluctantly.
export const chainRedirects = (url: URL, rewrites: readonly UrlRewrite[]): URL | null =>
  rewrites.reduce<URL | null>((moved, rewrite) => rewrite(moved ?? url) ?? moved, null);
