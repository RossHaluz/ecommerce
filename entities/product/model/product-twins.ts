// Pilot: only these groups point Google at one page; widen after Search Console confirms they index (check ~16.12).
const PILOT_TWIN_CODES = new Set(["4M0853651AJ", "4M0821105D"]);

const isPilot = (catalogNumber: string | null | undefined) =>
  PILOT_TWIN_CODES.has(String(catalogNumber ?? "").trim().toUpperCase());

/** The slug this page's canonical points to: the group's lead in the pilot, otherwise the page itself. */
export function twinCanonicalSlug(
  product: { product_name: string; catalog_number?: string | null },
  lead: string | null | undefined,
): string {
  return lead && isPilot(product.catalog_number) ? lead : product.product_name;
}

/** Twins get their own block, so «similar» must not offer them a second time. */
export function withoutTwins<T extends { id: string }>(similar: T[], twins: { id: string }[]): T[] {
  const twinIds = new Set(twins.map((twin) => twin.id));
  return similar.filter((product) => !twinIds.has(product.id));
}
