import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo/site-url";
import { loadSitemapCatalog } from "@/lib/seo/sitemap/load-sitemap-catalog";
import { SITEMAP_SECTIONS, isSitemapSection } from "@/lib/seo/sitemap/sitemap-sections";
import { XML_HEADERS, buildUrlsetXml } from "@/lib/seo/sitemap/sitemap-xml";

export const revalidate = 3600;

export const generateStaticParams = () => Object.keys(SITEMAP_SECTIONS).map((section) => ({ file: `${section}.xml` }));

/** /sitemaps/products.xml, /sitemaps/pages.xml … — по файлу на тип сторінок. */
export async function GET(_request: Request, { params }: { params: { file: string } }) {
  const section = params.file.replace(/\.xml$/, "");
  if (!params.file.endsWith(".xml") || !isSitemapSection(section)) notFound();

  const entries = SITEMAP_SECTIONS[section](await loadSitemapCatalog());
  const urlset = entries.map(({ path, images }) => ({ loc: `${SITE_URL}${path === "/" ? "" : path}`, images }));
  return new Response(buildUrlsetXml(urlset), { headers: XML_HEADERS });
}
