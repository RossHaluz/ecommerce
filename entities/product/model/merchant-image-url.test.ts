import { describe, expect, it } from "vitest";
import { merchantImageUrl } from "./merchant-image-url";

describe("merchantImageUrl", () => {
  it("puts the photo's size into the URL, so a resized file gets a new address", () => {
    expect(merchantImageUrl({ url: "9528-1.webp", width: 1111, height: 500 })).toMatch(/\/products\/9528-1\.webp\?v=1111x500$/);
  });

  it("leaves the URL as it is when the size is unknown", () => {
    expect(merchantImageUrl({ url: "9528-1.JPG" })).toMatch(/\/products\/9528-1\.JPG$/);
  });

  it("gives nothing for a photo without a file", () => {
    expect(merchantImageUrl({ url: "" })).toBeNull();
  });
});
