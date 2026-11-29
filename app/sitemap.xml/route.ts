import { SITE_URL } from "@/lib/seo/site-url";
import { SITEMAP_SECTIONS } from "@/lib/seo/sitemap/sitemap-sections";
import { XML_HEADERS, buildSitemapIndexXml } from "@/lib/seo/sitemap/sitemap-xml";

/** Та сама адреса, що знають robots.txt і Search Console, — тепер індекс окремих sitemap. */
export function GET() {
  const files = Object.keys(SITEMAP_SECTIONS).map((section) => `${SITE_URL}/sitemaps/${section}.xml`);
  return new Response(buildSitemapIndexXml(files), { headers: XML_HEADERS });
}
