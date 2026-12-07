import Section from "@/components/section";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo/alternates";
import { InfoSection } from "@/components/info-page/info-section";
import { buildDeliverySections, type DeliveryPageCopy } from "./model/delivery-sections";

interface DeliveryPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: DeliveryPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "deliveryPage" });

  return {
    alternates: buildAlternates("/delivery", params.locale),
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

const DeliveryPage = async ({ params }: DeliveryPageProps) => {
  // Без цього переклади читають мову з headers() і сторінка стає динамічною.
  setRequestLocale(params.locale);
  const t = await getTranslations();
  const sections = buildDeliverySections(t.raw("deliveryPage") as DeliveryPageCopy, {
    delivery: t.raw("checkout.delivery"),
    payment: t.raw("checkout.payment"),
  });

  return (
    <Section title={t("deliveryPage.pageTitle")} titleAs="h1">
      <div className="flex max-w-[760px] flex-col gap-6">
        {sections.map((section) => (
          <InfoSection key={section.title} {...section} />
        ))}
      </div>
    </Section>
  );
};

export default DeliveryPage;
