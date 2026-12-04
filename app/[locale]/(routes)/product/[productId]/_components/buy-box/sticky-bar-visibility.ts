/**
 * Panel shows whenever the main CTA is off screen — below it too: on a phone the photo pushes «Купити» under the fold,
 * and a quarter of visitors left before scrolling to it (Clarity, 2026-12).
 */
export const isStickyBarVisible = (mainCta: { isIntersecting: boolean } | undefined) =>
  mainCta !== undefined && !mainCta.isIntersecting;
