/** The photo `delta` steps away, wrapping past either end. */
export const stepPhoto = (index: number, delta: number, count: number): number =>
  count > 0 ? (((index + delta) % count) + count) % count : 0;

const KEY_STEPS: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

/** Which way a key flips the photos: 1 forward, -1 back, 0 when it is not a photo key. */
export const keyStep = (key: string): number => KEY_STEPS[key] ?? 0;
