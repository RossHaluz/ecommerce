import type { Metadata } from "next";
import { Suspense } from "react";
import { Mulish } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { AnalyticsOnFirstInteraction } from "@/components/analytics/analytics-on-first-interaction";
import { RememberAdVisit } from "@/components/analytics/remember-ad-visit";
import { TrackPhoneClicks } from "@/components/analytics/track-phone-clicks";
import { ReportInp } from "@/components/analytics/report-inp";
import { ToastContainer } from "react-toastify";
import { HydrationBoundary } from "@tanstack/react-query";

import "../globals.css";
import "react-toastify/dist/ReactToastify.css";

import Header from "@/components/header";
import { HolidayNotice } from "@/components/holiday-notice";
import Footer from "@/components/footer/footer";
import ProviderWrapper from "@/redux/provider";
import ReactQueryProvider from "@/components/react-query-provider";
import ScrollToTop from "@/components/scroll-to-top";
import ScrollUp from "@/components/scroll-up";
import { HideBarsOnScroll } from "@/features/scroll-bars";
import ContactsWidget from "@/components/contacts-widget";
import { ChannelPrompt } from "@/features/channel-prompt";
import { ModelRating } from "@/features/model-rating";
import { CityPicker } from "@/features/city";
import { FavoritesSync } from "@/features/favorites/components/favorites-sync";
import { NavigationProgress } from "@/components/navigation-progress";
import { prefetchCatalog } from "@/features/catalog/prefetch-catalog";
import { ModelCategoriesProvider } from "@/features/catalog/model-categories/model-categories-context";
import { clientMessages } from "@/i18n/client-messages";
import { fetchShopRate } from "@/lib/api/exchange-rate";
import { ExchangeRateProvider } from "@/components/providers/exchange-rate-provider";
import { SITE_URL } from "@/lib/seo/site-url";
import { withSocialPreview } from "@/lib/seo/social-preview";
import { localeRobots } from "@/lib/seo/locale-robots";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_HTML_LANG,
  isLocale,
  type Locale,
} from "@/i18n/locales";

const mulish = Mulish({ subsets: ["latin", "cyrillic"] });


export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const t = await getTranslations({ locale, namespace: "meta" });

  // canonical/hreflang/og:url — лише в сторінках (buildAlternates): layout не
  // знає шляху, і раніше всі сторінки оголошували себе копією головної.
  return withSocialPreview(
    {
      metadataBase: new URL(SITE_URL),
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      icons: { icon: "/favicon.ico" },
      ...localeRobots(locale),
    },
    locale,
  );
}

const LocaleLayout = async ({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) => {
  if (!isLocale(params.locale)) notFound();

  const locale = params.locale as Locale;
  setRequestLocale(locale);
  const [messages, catalogState, shopRate] = await Promise.all([
    getMessages(),
    prefetchCatalog(),
    fetchShopRate(),
  ]);

  return (
    <html lang={LOCALE_HTML_LANG[locale]}>
      <body className={mulish.className}>
        <NextIntlClientProvider messages={clientMessages(messages)}>
          <ProviderWrapper>
            <ReactQueryProvider>
              <ExchangeRateProvider rate={shopRate}>
              <HydrationBoundary state={catalogState}>
                <NavigationProgress />
                <ScrollToTop />
                <ScrollUp />
                <HideBarsOnScroll />
                <ContactsWidget />
                <ChannelPrompt />
                {/* GoogleOneTap and PushPrompt paused 18–25.12: site orders stopped right after they shipped on 14.12; restore or delete them then (REFACTOR_SEO_PLAN.md). */}
                <ModelRating />
                <CityPicker />
                <FavoritesSync />

                <HolidayNotice />
                <ModelCategoriesProvider>
                  <Header />
                  <main>{children}</main>
                </ModelCategoriesProvider>
                {/* Готова межа гідратується окремо й з паузами: футер не подовжує перше довге завдання (TBT). */}
                <Suspense>
                  <Footer />
                </Suspense>
                <ToastContainer />
              </HydrationBoundary>
              </ExchangeRateProvider>
            </ReactQueryProvider>
          </ProviderWrapper>
        </NextIntlClientProvider>
      </body>
      <AnalyticsOnFirstInteraction />
      <RememberAdVisit />
      <TrackPhoneClicks />
      <ReportInp />
    </html>
  );
};

export default LocaleLayout;
