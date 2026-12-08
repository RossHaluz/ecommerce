import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/seo/json-ld";
import { buildBreadcrumbJsonLd } from "@/lib/seo/breadcrumb-json-ld";
import { catalogBreadcrumbTrail } from "@/lib/seo/catalog-breadcrumb-trail";
import { SITE_URL } from "@/lib/seo/site-url";

type CatalogBreadcrumbJsonLdProps = Parameters<typeof catalogBreadcrumbTrail>[0] & { locale: string };

export const CatalogBreadcrumbJsonLd = async ({ locale, ...crumbs }: CatalogBreadcrumbJsonLdProps) => {
  const t = await getTranslations({ locale, namespace: "nav" });
  const { trail, currentPath } = catalogBreadcrumbTrail(crumbs);

  return <JsonLd data={buildBreadcrumbJsonLd(trail, { siteUrl: SITE_URL, locale, homeLabel: t("home"), currentPath })} />;
};
