import { describe, expect, it } from "vitest";
import { buildWebsiteJsonLd } from "./website-json-ld";

describe("buildWebsiteJsonLd", () => {
  it("names the site at its home page, with the bare domain as a fallback name", () => {
    expect(buildWebsiteJsonLd("https://audiparts.com.ua")).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://audiparts.com.ua/#website",
      name: "Audiparts",
      alternateName: ["AudiParts", "audiparts.com.ua"],
      url: "https://audiparts.com.ua/",
    });
  });
});
