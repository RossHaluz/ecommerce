import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { getCategories } from "@/actions/get-data";
import { getFullCatalog } from "@/lib/api";
import type { PassportTranslate } from "@/entities/product/model/product-passport";
import { fetchShopRate } from "@/lib/api/exchange-rate";
import { toMerchantFeedItem } from "@/entities/product/model/merchant-feed-item";
import { categoryPaths } from "@/entities/product/model/merchant-product-type";
import { buildMerchantFeedXml } from "@/lib/seo/merchant-feed-xml";
import { SITE_URL } from "@/lib/seo/site-url";

// Фід Google Merchant (/google-merchant.xml переписується сюди в next.config). Сегмент з параметром і без
// generateStaticParams — щоб фід складався при першому зверненні, а не під час збірки (повний каталог на збірці
// разом з рештою сторінок на секунди позбавляв API бази), і далі годину жив у кеші.
export const revalidate = 3600;
// Без цього маршрут з параметром рендериться на кожен запит — і кожен тягне повний каталог.
export const dynamic = "force-static";

const MERCHANT_FEED = "google-merchant.xml";

export async function GET(_request: Request, { params }: { params: { file: string } }) {
  if (params.file !== MERCHANT_FEED) notFound();

  const [data, rate, categories, passportT] = await Promise.all([
    getFullCatalog(),
    fetchShopRate(),
    getCategories(),
    // Фід один — для українського Google Shopping.
    getTranslations({ locale: "uk", namespace: "product.passport" }),
  ]);

  // An empty feed tells Google every product is gone; an error makes it keep the last one and retry.
  if (!data?.products?.length || !rate) {
    throw new Error("google-merchant.xml: каталог або курс не завантажились");
  }

  // product_type is optional for Google, so a failed catalog request costs the tag, not the whole feed.
  const context = {
    siteUrl: SITE_URL,
    usdToUahRate: rate.usdToUah,
    categoryPaths: categories ? categoryPaths(categories) : undefined,
    passportT: passportT as unknown as PassportTranslate,
  };
  const items = data.products
    .map((product) => toMerchantFeedItem(product, context))
    .filter((item) => item !== null);

  return new Response(buildMerchantFeedXml(items, { siteUrl: SITE_URL }), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
