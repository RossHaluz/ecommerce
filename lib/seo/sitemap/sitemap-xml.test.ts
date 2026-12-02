import { describe, expect, it } from "vitest";
import { buildSitemapIndexXml, buildUrlsetXml } from "./sitemap-xml";

describe("buildUrlsetXml", () => {
  it("lists each address once, escaped, without the image namespace when there are no photos", () => {
    expect(buildUrlsetXml([{ loc: "https://audiparts.test/a" }, { loc: "https://audiparts.test/b?x=1&y=2" }])).toBe(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        "<url><loc>https://audiparts.test/a</loc></url><url><loc>https://audiparts.test/b?x=1&amp;y=2</loc></url></urlset>",
    );
  });

  it("tells Google the day a page changed, right after its address", () => {
    expect(buildUrlsetXml([{ loc: "https://audiparts.test/product/fara", lastmod: "2026-11-23" }, { loc: "https://audiparts.test/b" }])).toContain(
      "<url><loc>https://audiparts.test/product/fara</loc><lastmod>2026-11-23</lastmod></url><url><loc>https://audiparts.test/b</loc></url>",
    );
  });

  it("adds each page's photos in Google's image tags", () => {
    const xml = buildUrlsetXml([
      { loc: "https://audiparts.test/product/fara", images: ["https://api.test/products/1.jpg", "https://api.test/products/2.jpg"] },
      { loc: "https://audiparts.test/product/bez-foto", images: [] },
    ]);

    expect(xml).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(xml).toContain(
      "<url><loc>https://audiparts.test/product/fara</loc>" +
        "<image:image><image:loc>https://api.test/products/1.jpg</image:loc></image:image>" +
        "<image:image><image:loc>https://api.test/products/2.jpg</image:loc></image:image></url>",
    );
    expect(xml).toContain("<url><loc>https://audiparts.test/product/bez-foto</loc></url>");
  });
});

describe("buildSitemapIndexXml", () => {
  it("points Google to every sitemap file", () => {
    const xml = buildSitemapIndexXml(["https://audiparts.test/sitemaps/pages.xml", "https://audiparts.test/sitemaps/products.xml"]);

    expect(xml).toContain('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml.match(/<sitemap><loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://audiparts.test/sitemaps/products.xml</loc>");
  });
});
