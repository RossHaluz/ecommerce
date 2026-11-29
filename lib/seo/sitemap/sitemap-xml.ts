const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>';
const NAMESPACE = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';

/** Один sitemap: адреси сторінок одного типу. */
export const buildUrlsetXml = (urls: string[]) =>
  `${XML_HEAD}<urlset ${NAMESPACE}>${urls.map((url) => `<url><loc>${escapeXml(url)}</loc></url>`).join("")}</urlset>`;

/** Індекс: перелік sitemap, які Google читає за однією адресою /sitemap.xml. */
export const buildSitemapIndexXml = (sitemapUrls: string[]) =>
  `${XML_HEAD}<sitemapindex ${NAMESPACE}>${sitemapUrls.map((url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`).join("")}</sitemapindex>`;

export const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8" };
