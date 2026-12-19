import { SITE_NAME } from "./site-name";

/** schema.org WebSite for the home page: Google shows the site name in results from it instead of the bare domain. */
export const buildWebsiteJsonLd = (siteUrl: string) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: SITE_NAME,
  alternateName: ["AudiParts", new URL(siteUrl).hostname],
  url: `${siteUrl}/`,
});
