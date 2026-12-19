import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALE_HTML_LANG, isLocale } from "@/i18n/locales";
import { SITE_NAME } from "./site-name";

export interface PreviewImage {
  url: string;
  alt: string;
}

/**
 * Картка посилання у Viber, Telegram, Facebook — з назви, опису й фото самої сторінки. Next не зливає openGraph
 * по полях: сторінка без власного брала загальний з layout, і посилання на фару показувало текст головної без фото.
 */
export function withSocialPreview(meta: Metadata, locale: string, image?: PreviewImage | null): Metadata {
  const title = typeof meta.title === "string" ? meta.title : undefined;
  const description = meta.description ?? undefined;
  const canonical = meta.alternates?.canonical;
  const images = image ? [image] : undefined;

  return {
    ...meta,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: LOCALE_HTML_LANG[isLocale(locale) ? locale : DEFAULT_LOCALE].replace("-", "_"),
      title,
      description,
      ...(typeof canonical === "string" && { url: canonical }),
      ...(images && { images }),
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(images && { images }) },
  };
}
