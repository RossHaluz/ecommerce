/**
 * Panel shows until the main CTA is fully on screen — below it too: on a phone the photo pushes «Купити» under
 * the fold (or leaves only its top edge peeking), and a quarter of visitors left before scrolling to it (Clarity, 2026-12).
 */
export const STICKY_BAR_THRESHOLD = 1;

export const isStickyBarVisible = (mainCta: { intersectionRatio: number } | undefined) =>
  mainCta !== undefined && mainCta.intersectionRatio < STICKY_BAR_THRESHOLD;
