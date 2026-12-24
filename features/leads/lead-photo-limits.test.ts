import { describe, expect, it } from "vitest";
import { MAX_LEAD_PHOTOS, MAX_LEAD_PHOTO_BYTES, addLeadPhotos, keepLeadPhotos } from "./lead-photo-limits";

const photo = (name: string, size = 1024, type = "image/jpeg") => ({ name, size, type, lastModified: 1 }) as File;

describe("addLeadPhotos", () => {
  it("adds a second pick to the photos already chosen instead of replacing them", () => {
    const first = [photo("a.jpg"), photo("b.jpg")];
    expect(addLeadPhotos(first, [photo("c.jpg")])).toEqual({ kept: [...first, photo("c.jpg")], skipped: 0 });
  });

  it("does not add the same photo twice", () => {
    const first = [photo("a.jpg")];
    expect(addLeadPhotos(first, [photo("a.jpg")])).toEqual({ kept: first, skipped: 0 });
  });

  it(`stops at ${MAX_LEAD_PHOTOS} across several picks and counts the rest as skipped`, () => {
    const first = Array.from({ length: MAX_LEAD_PHOTOS - 1 }, (_, i) => photo(`p${i}.jpg`));
    const { kept, skipped } = addLeadPhotos(first, [photo("x.jpg"), photo("y.jpg")]);
    expect(kept).toHaveLength(MAX_LEAD_PHOTOS);
    expect(skipped).toBe(1);
  });
});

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
