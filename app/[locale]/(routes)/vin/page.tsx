import Section from "@/components/section";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo/alternates";
import { InfoSection, type InfoSectionContent } from "@/components/info-page/info-section";
import { VinRequestPanel } from "@/components/search-by-vin-code/vin-request-panel";

interface VinPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: VinPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "vinPage" });

  return {
    alternates: buildAlternates("/vin", params.locale),
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

/** Landing for «запчастини Audi за VIN» searches: the same request form as the header dialog, plus how it works. */
const VinPage = async ({ params }: VinPageProps) => {
  // Без цього переклади читають мову з headers() і сторінка стає динамічною.
  setRequestLocale(params.locale);
  const t = await getTranslations("vinPage");
  const sections = Object.values(t.raw("sections") as Record<string, InfoSectionContent>);

  return (
    <Section title={t("pageTitle")} titleAs="h1">
      <div className="flex max-w-[760px] flex-col gap-6">
        <p className="text-[15px] leading-6 text-[#484848]">{t("intro")}</p>
        <VinRequestPanel />
        {sections.map((section) => (
          <InfoSection key={section.title} {...section} />
        ))}
      </div>
    </Section>
  );
};

export default VinPage;
