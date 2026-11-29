import { getTranslations } from "next-intl/server";
import { getAllProducts, getCategories } from "@/actions/get-data";
import type { PassportTranslate } from "@/entities/product/model/product-passport";
import { fetchShopRate } from "@/lib/api/exchange-rate";
import { toMerchantFeedItem } from "@/entities/product/model/merchant-feed-item";
import { categoryPaths } from "@/entities/product/model/merchant-product-type";
import { buildMerchantFeedXml } from "@/lib/seo/merchant-feed-xml";
import { SITE_URL } from "@/lib/seo/site-url";

export const revalidate = 3600;

export async function GET() {
  const [data, rate, categories, passportT] = await Promise.all([
    getAllProducts({ pageSize: 10000 }),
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
