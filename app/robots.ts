import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site-url";
import { DEFAULT_LOCALE, LOCALES } from "@/i18n/locales";

// Боти навчання ШІ: ~45% запитів, покупців не приводять, а сервер з 1 ГБ падав від них по пам'яті (жовтень 2026).
// Пошукові (Googlebot, bingbot, OAI-SearchBot) сюди не додавати — вони приводять трафік.
export const AI_TRAINING_BOTS = ["GPTBot", "meta-externalagent", "ClaudeBot", "Bytespider"];

const PRIVATE_PATHS = ["/account", "/cart", "/checkout", "/search", "/success"];
// Мова з префіксом має ті самі приватні сторінки: без цього Googlebot сканував /pl/search (~50 разів на добу).
const LOCALE_PREFIXES = ["", ...LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).map((locale) => `/${locale}`)];
const PRIVATE_DISALLOW = LOCALE_PREFIXES.flatMap((prefix) => PRIVATE_PATHS.map((path) => prefix + path));

// ?_rsc= — дані Next.js для переходу за посиланням, не сторінка: боти, що рендерять JS, тягнуть їх prefetch-ем,
// і кожен такий запит сервер рендерить (19.12: GoogleOther 683, InspectionTool 269, Reflectionbot 218; Googlebot — 4).
export const RSC_PAYLOAD_DISALLOW = ["/*?_rsc=", "/*&_rsc="];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...PRIVATE_DISALLOW, ...RSC_PAYLOAD_DISALLOW],
      },
      { userAgent: AI_TRAINING_BOTS, disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
