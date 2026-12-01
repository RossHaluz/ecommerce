import { describe, expect, it } from "vitest";
import { withSocialPreview } from "./social-preview";

const meta = {
  title: "4M8941035 — Фара ліва Matrix Audi (Ауді) Q8 | Audiparts",
  description: "Купити фару ліву Matrix 4M8941035 для Audi Q8. В наявності.",
  alternates: { canonical: "/product/fara-liva-matrix-q8-4m8941035-8530" },
};
const photo = { url: "https://api.audiparts.com.ua/products/a.jpg", alt: "Фара ліва Matrix Audi Q8, OE 4M8941035" };

describe("withSocialPreview", () => {
  it("builds the link card from the page's own title, description, address and photo", () => {
    const result = withSocialPreview(meta, "uk", photo);

    expect(result.openGraph).toEqual({
      type: "website",
      siteName: "Audiparts",
      locale: "uk_UA",
      title: meta.title,
      description: meta.description,
      url: "/product/fara-liva-matrix-q8-4m8941035-8530",
      images: [photo],
    });
    expect(result.twitter).toEqual({ card: "summary_large_image", title: meta.title, description: meta.description, images: [photo] });
  });

  it("keeps the rest of the metadata as it was", () => {
    const result = withSocialPreview({ ...meta, robots: { index: false, follow: true } }, "uk", photo);
    expect(result.robots).toEqual({ index: false, follow: true });
    expect(result.alternates).toBe(meta.alternates);
  });

  it("falls back to a small card without a photo, and to Ukrainian for an unknown locale", () => {
    const result = withSocialPreview(meta, "xx", null);

    expect(result.openGraph).not.toHaveProperty("images");
    expect(result.openGraph).toMatchObject({ locale: "uk_UA" });
    expect(result.twitter).toMatchObject({ card: "summary" });
  });

  it("speaks Polish on /pl", () => {
    expect(withSocialPreview(meta, "pl").openGraph).toMatchObject({ locale: "pl_PL" });
  });
});
