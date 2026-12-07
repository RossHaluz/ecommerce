import Section from "@/components/section";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo/alternates";
import { InfoSection } from "@/components/info-page/info-section";
import { buildAboutSections, type AboutPageCopy } from "./model/about-sections";

interface AboutPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale: params.locale, namespace: "aboutPage" });

  return {
    alternates: buildAlternates("/about", params.locale),
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

const AboutPage = async ({ params }: AboutPageProps) => {
  // Без цього переклади читають мову з headers() і сторінка стає динамічною.
  setRequestLocale(params.locale);
  const t = await getTranslations();
  const sections = buildAboutSections(t.raw("aboutPage") as AboutPageCopy, t.raw("contact"));

  return (
    <Section title={t("aboutPage.pageTitle")} titleAs="h1">
      <div className="flex max-w-[760px] flex-col gap-6">
        {sections.map((section) => (
          <InfoSection key={section.title} {...section} />
        ))}
      </div>
    </Section>
  );
};

export default AboutPage;
