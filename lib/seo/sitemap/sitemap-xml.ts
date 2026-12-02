const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>';
const NAMESPACE = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
const IMAGE_NAMESPACE = 'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"';

export interface UrlsetEntry {
  loc: string;
  /** YYYY-MM-DD — коли сторінка змінилась; Google першими перечитує змінені. */
  lastmod?: string;
  images?: string[];
}

const imageTags = (images: string[] = []) =>
  images.map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`).join("");

/** Один sitemap: адреси сторінок одного типу, з фото там, де вони є (простір image — лише тоді). */
export const buildUrlsetXml = (entries: UrlsetEntry[]) => {
  const withImages = entries.some((entry) => entry.images?.length);
  const namespaces = withImages ? `${NAMESPACE} ${IMAGE_NAMESPACE}` : NAMESPACE;
  const urls = entries
    .map(({ loc, lastmod, images }) => `<url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}${imageTags(images)}</url>`)
    .join("");
  return `${XML_HEAD}<urlset ${namespaces}>${urls}</urlset>`;
};

/** Індекс: перелік sitemap, які Google читає за однією адресою /sitemap.xml. */
export const buildSitemapIndexXml = (sitemapUrls: string[]) =>
  `${XML_HEAD}<sitemapindex ${NAMESPACE}>${sitemapUrls.map((url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`).join("")}</sitemapindex>`;

export const XML_HEADERS = { "Content-Type": "application/xml; charset=utf-8" };
