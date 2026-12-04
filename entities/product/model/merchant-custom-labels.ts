// Labels split Shopping bids into groups: a 7 ₴ click pays off on a 20 000 ₴ bumper, not on a 300 ₴ clip.
// Bounds come from the feed's spread on 2026-12-04 (quartiles ≈ 900 / 1 800 / 4 100 ₴).
const PRICE_BANDS = [
  { from: 10000, label: "price-10k-plus" },
  { from: 3000, label: "price-3k-10k" },
  { from: 1000, label: "price-1k-3k" },
  { from: 0, label: "price-0-1k" },
] as const;

// Popularity = customer product views over the last 30 days (GA4), refreshed by the api.
const POPULAR_FROM = 5;

export const priceBandLabel = (priceUah: number) => PRICE_BANDS.find((band) => priceUah >= band.from)!.label;

export const popularityLabel = (popularity = 0) =>
  popularity >= POPULAR_FROM ? "popular" : popularity > 0 ? "viewed" : "not-viewed";
