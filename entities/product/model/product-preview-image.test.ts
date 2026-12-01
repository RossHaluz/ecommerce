import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { firstProductPreviewImage, productPreviewImage } from "./product-preview-image";

const headlight = {
  title: "фара ліва matrix q8",
  catalog_number: "4M8941035",
  models: [{ model: { name: "Q8 2018- 2023" } }],
  images: [{ url: "fara-1.jpg" }, { url: "fara-2.jpg" }],
};

describe("productPreviewImage", () => {
  beforeEach(() => {
    vi.stubEnv("BACKEND_URL", "https://api.audiparts.com.ua");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("takes the first photo with the same description Google Images gets", () => {
    expect(productPreviewImage(headlight)).toEqual({
      url: "https://api.audiparts.com.ua/products/fara-1.jpg",
      alt: "Фара ліва matrix Q8 для Audi Q8 (2018–2023), OE 4M8941035",
    });
  });

  it("is null for a product without photos", () => {
    expect(productPreviewImage({ ...headlight, images: [] })).toBeNull();
  });

  it("gives a list the photo of its first product that has one", () => {
    const noPhoto = { ...headlight, title: "кронштейн", images: [] };
    expect(firstProductPreviewImage([noPhoto, headlight])?.url).toBe("https://api.audiparts.com.ua/products/fara-1.jpg");
    expect(firstProductPreviewImage([noPhoto])).toBeNull();
    expect(firstProductPreviewImage()).toBeNull();
  });
});
