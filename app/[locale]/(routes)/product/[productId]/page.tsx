import React from "react";
import ProductInfo from "./_components/product-info";
import { getSimilarProducts } from "@/actions/get-data";
import { fetchShopRate } from "@/lib/api/exchange-rate";
import { usdToUah } from "@/lib/format/price";
import { loadProduct } from "./load-product";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo/alternates";
import { localeRobots } from "@/lib/seo/locale-robots";
import { PRODUCT_INDEXED_LOCALES, isLocale } from "@/i18n/locales";
import { buildBreadcrumbJsonLd } from "@/lib/seo/breadcrumb-json-ld";
import { SITE_URL } from "@/lib/seo/site-url";
import { brandedModelName } from "@/lib/seo/model-brand";
import SimilarProducts from "./_components/similar-products/similar-products";
import { ProductTwins } from "./_components/twins/product-twins";
import { getModelFamilies, getProductTwins } from "@/lib/api";
import { twinCanonicalSlug, withoutTwins } from "@/entities/product/model/product-twins";
import { TrailBreadcrumbs } from "@/components/seo/trail-breadcrumbs";
import { Separator } from "@/components/ui/separator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildProductJsonLd } from "@/entities/product/model/product-json-ld";
import { buildProductPassport, passportText, type PassportTranslate } from "@/entities/product/model/product-passport";
import { buildProductMeta } from "@/entities/product/model/product-meta";
import { productPreviewImage } from "@/entities/product/model/product-preview-image";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { buildProductHeading } from "@/entities/product/model/product-heading";
import { buildProductBreadcrumbs } from "@/entities/product/model/product-breadcrumbs";
import { toProductCard } from "@/entities/product/model/product-card";
import { splitSimilar } from "@/entities/product/model/split-similar";
import { allFitModel } from "@/entities/product/model/all-fit-model";
import type { Product } from "@/lib/types";
import { TrackViewItem } from "./_components/track-view-item";

interface ProductPageProps {
  params: {
    locale: string;
    productId: string;
  };
}

// Порожній список: товари рендеряться при першому запиті й далі віддаються з кешу
// (ціна/наявність оновлюються за revalidate каталогу). Без цього — рендер на кожен
// перехід, і на повільному телефоні товар відкривався ~2 с.
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { productId } = params;
  const [{ product }, shopRate, twins] = await Promise.all([
    loadProduct(productId, params.locale),
    fetchShopRate(),
    getProductTwins(productId),
  ]);
  const priceUah = shopRate?.usdToUah && Number(product.price) > 0 ? usdToUah(product.price, shopRate.usdToUah) : null;
  const canonicalSlug = twinCanonicalSlug(product, twins?.lead);

  return withSocialPreview(
    {
      alternates: buildAlternates(`/product/${canonicalSlug}`, params.locale, PRODUCT_INDEXED_LOCALES),
      ...(isLocale(params.locale) && localeRobots(params.locale, PRODUCT_INDEXED_LOCALES)),
      ...buildProductMeta({ ...product, priceUah }),
    },
    params.locale,
    productPreviewImage(product),
  );
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const { productId, locale } = params;
  // Без цього getTranslations у дочірніх компонентах читає мову з headers() — сторінка стає динамічною.
  setRequestLocale(locale);
  const [{ product }, similarProducts, twinGroup, t, passportT, shopRate, modelLines] = await Promise.all([
    // Вигаданий товар — справжня 404; стара адреса перейменованого — постійна переадресація.
    loadProduct(productId, locale),
    getSimilarProducts(productId),
    getProductTwins(productId),
    getTranslations("nav"),
    getTranslations({ locale, namespace: "product.passport" }),
    fetchShopRate(),
    getModelFamilies(),
  ]);

  const heading = buildProductHeading(product);
  const twins = (twinGroup?.twins ?? []).map(toProductCard);
  const similar = splitSimilar<Product>(
    withoutTwins((similarProducts ?? []).map(toProductCard), twins),
    Boolean(product.isArchived),
  );
  const onlyModel = product.models?.length === 1 ? product.models[0].model : undefined;
  const similarModel = onlyModel && allFitModel(similar.below, onlyModel.id) ? brandedModelName(onlyModel.name) : undefined;
  const trail = buildProductBreadcrumbs({ ...product, title: heading }, locale, modelLines);
  // Російські фрази — лише на українській сторінці: на польській вони були б третьою мовою.
  const passport = buildProductPassport(product, passportT as unknown as PassportTranslate, { withRussianPhrases: locale === "uk" });
  const productJsonLd = buildProductJsonLd(
    { ...product, description: passportText(passport, product.description) },
    shopRate?.usdToUah ?? null,
  );

  return (
    <div className="container my-6 flex flex-col gap-4">
      <TrailBreadcrumbs trail={trail} homeLabel={t("home")} />
      {productJsonLd && <JsonLd data={productJsonLd} />}
      <JsonLd
        data={buildBreadcrumbJsonLd(trail, {
          siteUrl: SITE_URL,
          locale,
          homeLabel: t("home"),
          currentPath: `/product/${productId}`,
        })}
      />
      <TrackViewItem
        item={{
          article: product.article,
          product_name: product.product_name,
          title: product.title,
          price: product.price,
          categories: product.categories,
        }}
      />
      <Separator />
      <ProductInfo initialData={product} heading={heading} soldAlternatives={similar.inSoldBox} passport={passport} />
      <Separator />
      <ProductTwins twins={twins} />
      <SimilarProducts similarProducts={similar.below} model={similarModel} />
    </div>
  );
};

export default ProductPage;
