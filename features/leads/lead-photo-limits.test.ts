import { describe, expect, it } from "vitest";
import { MAX_LEAD_PHOTOS, MAX_LEAD_PHOTO_BYTES, keepLeadPhotos } from "./lead-photo-limits";

const photo = (name: string, size = 1024, type = "image/jpeg") => ({ name, size, type }) as File;

describe("keepLeadPhotos", () => {
  it("keeps every photo within the limits", () => {
    const files = [photo("a.jpg"), photo("b.jpg")];
    expect(keepLeadPhotos(files)).toEqual({ kept: files, skipped: 0 });
  });

  it(`keeps only the first ${MAX_LEAD_PHOTOS}: the server refuses the whole request beyond that`, () => {
    const files = Array.from({ length: MAX_LEAD_PHOTOS + 2 }, (_, i) => photo(`p${i}.jpg`));
    const { kept, skipped } = keepLeadPhotos(files);
    expect(kept).toEqual(files.slice(0, MAX_LEAD_PHOTOS));
    expect(skipped).toBe(2);
  });

  it("drops a photo over the size limit and counts it as skipped", () => {
    const big = photo("big.jpg", MAX_LEAD_PHOTO_BYTES + 1);
    const ok = photo("ok.jpg", MAX_LEAD_PHOTO_BYTES);
    expect(keepLeadPhotos([big, ok])).toEqual({ kept: [ok], skipped: 1 });
  });

  it("keeps JPEG, PNG and WebP, and counts a format the server drops (HEIC) as skipped", () => {
    const allowed = [photo("a.jpg"), photo("b.png", 1024, "image/png"), photo("c.webp", 1024, "image/webp")];
    const heic = photo("d.heic", 1024, "image/heic");
    expect(keepLeadPhotos([...allowed, heic])).toEqual({ kept: allowed, skipped: 1 });
  });
});
