// Shorter codes («8MA», «4M0», «-») are placeholders, not a part number — the same limit as the backend's twins/twin-key.js.
export const MIN_OE_LENGTH = 6;

/** The OE number as shown to people and search engines, or "" when the field holds a placeholder. */
export function realOeNumber(catalogNumber?: string | null): string {
  const oe = (catalogNumber ?? "").replace(/\s+/g, " ").trim();
  return oe.length >= MIN_OE_LENGTH ? oe : "";
}
