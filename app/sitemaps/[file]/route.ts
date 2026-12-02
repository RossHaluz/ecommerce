import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo/site-url";
import { loadSitemapCatalog } from "@/lib/seo/sitemap/load-sitemap-catalog";
import { SITEMAP_SECTIONS, isSitemapSection } from "@/lib/seo/sitemap/sitemap-sections";
import { XML_HEADERS, buildUrlsetXml } from "@/lib/seo/sitemap/sitemap-xml";

// Без generateStaticParams: файл складається при першому зверненні й годину живе в кеші. Збирати його під час
// збірки — це кілька повних каталогів разом із ~70 сторінками, і API на секунди втрачав базу (500 у відвідувачів).
export const revalidate = 3600;
// Без цього маршрут з параметром рендериться на кожен запит — і кожен тягне повний каталог.
export const dynamic = "force-static";

/** /sitemaps/products.xml, /sitemaps/pages.xml … — по файлу на тип сторінок. */
export async function GET(_request: Request, { params }: { params: { file: string } }) {
  const section = params.file.replace(/\.xml$/, "");
  if (!params.file.endsWith(".xml") || !isSitemapSection(section)) notFound();

  const entries = SITEMAP_SECTIONS[section](await loadSitemapCatalog());
  const urlset = entries.map(({ path, lastmod, images }) => ({ loc: `${SITE_URL}${path === "/" ? "" : path}`, lastmod, images }));
  return new Response(buildUrlsetXml(urlset), { headers: XML_HEADERS });
}
