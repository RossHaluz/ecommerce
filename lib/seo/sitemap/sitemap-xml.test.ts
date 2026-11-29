import { describe, expect, it } from "vitest";
import { buildSitemapIndexXml, buildUrlsetXml } from "./sitemap-xml";

describe("buildUrlsetXml", () => {
  it("lists each address once, escaped", () => {
    expect(buildUrlsetXml(["https://audiparts.test/a", "https://audiparts.test/b?x=1&y=2"])).toBe(
      '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        "<url><loc>https://audiparts.test/a</loc></url><url><loc>https://audiparts.test/b?x=1&amp;y=2</loc></url></urlset>",
    );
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
