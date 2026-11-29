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

  const paths = SITEMAP_SECTIONS[section](await loadSitemapCatalog());
  return new Response(buildUrlsetXml(paths.map((path) => `${SITE_URL}${path === "/" ? "" : path}`)), { headers: XML_HEADERS });
}
